import prisma from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";
import { QRAttendanceService } from "../qrAttendance/qrAttendance.service.js";
// Note: Employee service now works with User model since Employee was merged into User
export class EmployeeService {
    static async create(companyId, data) {
        return prisma.$transaction(async (tx) => {
            // Since Employee was merged into User, we create a User with employee data
            // Note: This assumes the user account is created separately, and we're just adding employee data
            // For now, we'll create a user with minimal auth data and employee data
            // In practice, this might need to be refactored to separate user creation from employee data addition
            const employeeData = { ...data.employee };
            if (employeeData.hireDate) {
                employeeData.hireDate = new Date(employeeData.hireDate);
            }
            // Create user with employee data
            const user = await tx.user.create({
                data: {
                    ...employeeData,
                    companyId,
                    // Set default values for required user fields
                    passwordHash: "temp", // This should be set properly in user creation
                    roleId: "default-role-id", // This should be set based on business logic
                    isActive: true,
                },
            });
            if (data.workSchedule &&
                (data.employee.contractType === "DAILY" ||
                    data.employee.contractType === "HOURLY")) {
                const { startDate, endDate, hoursPerDay } = data.workSchedule;
                if (new Date(startDate) >= new Date(endDate)) {
                    throw new Error("startDate must be before endDate");
                }
                await tx.workSchedule.create({
                    data: {
                        employeeId: user.id,
                        startDate: new Date(startDate),
                        endDate: new Date(endDate),
                        type: data.employee.contractType,
                        hoursPerDay: data.employee.contractType === "HOURLY" ? hoursPerDay ?? 8 : null,
                    },
                });
            }
            return user;
        });
    }
    static async list(companyId, filters) {
        return prisma.user.findMany({
            where: {
                companyId,
                isActive: filters?.active ?? true,
                // TODO: Add filter to only return users with employee data (contractType not null)
                // This will be added after Prisma client regeneration
            },
            orderBy: { createdAt: "desc" },
        });
    }
    static async search(companyId, searchTerm, date, limit = 50) {
        if (date) {
            // With date filter - include work schedules and exclude employees with existing attendance
            return prisma.user.findMany({
                where: {
                    companyId,
                    isActive: true,
                    fullName: {
                        contains: searchTerm,
                    },
                    workSchedules: {
                        some: {
                            startDate: { lte: date },
                            endDate: { gte: date },
                        },
                    },
                    // Exclude employees who already have attendance for this date
                    NOT: {
                        workSchedules: {
                            some: {
                                attendances: {
                                    some: {
                                        date: date,
                                    },
                                },
                            },
                        },
                    },
                },
                orderBy: { fullName: "asc" },
                take: limit,
                include: {
                    workSchedules: {
                        where: {
                            startDate: { lte: date },
                            endDate: { gte: date },
                        },
                    },
                },
            });
        }
        else {
            // Without date filter - simple search
            return prisma.user.findMany({
                where: {
                    companyId,
                    isActive: true,
                    fullName: {
                        contains: searchTerm,
                    },
                },
                orderBy: { fullName: "asc" },
                take: limit,
            });
        }
    }
    static async toggleActive(companyId, employeeId) {
        const employee = await prisma.user.findUnique({
            where: { id: employeeId, companyId },
        });
        if (!employee)
            throw new AppError("Employee not found", 404);
        return prisma.user.update({
            where: { id: employeeId, companyId },
            data: { isActive: !employee.isActive },
        });
    }
    static async update(companyId, employeeId, data) {
        const employee = await prisma.user.findUnique({
            where: { id: employeeId, companyId },
        });
        if (!employee)
            throw new AppError("Employee not found", 404);
        return prisma.user.update({
            where: { id: employeeId, companyId },
            data,
        });
    }
    static async delete(companyId, employeeId) {
        const employee = await prisma.user.findUnique({
            where: { id: employeeId, companyId },
        });
        if (!employee)
            throw new AppError("Employee not found", 404);
        return prisma.user.delete({
            where: { id: employeeId, companyId },
        });
    }
    static async markAttendanceManual(employeeId, markedByUserId) {
        try {
            // Use the same attendance creation logic as QR validation
            const attendanceId = await QRAttendanceService['createAttendanceRecord'](employeeId, markedByUserId);
            return { attendanceId };
        }
        catch (error) {
            console.error('Error marking manual attendance:', error);
            throw new AppError('Failed to mark attendance', 500);
        }
    }
}
//# sourceMappingURL=employee.service.js.map