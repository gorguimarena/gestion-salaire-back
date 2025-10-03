import type { CreateAttendanceInput, UpdateAttendanceInput, MarkDailyAttendanceInput } from "./attendance.schema.js";
export declare class AttendanceService {
    static create(companyId: string, data: CreateAttendanceInput): Promise<{
        workSchedule: {
            employee: {
                contractType: import("../../generated/index.js").$Enums.ContractType | null;
                fullName: string;
                position: string | null;
                salaryOrRate: import("../../generated/runtime/library.js").Decimal | null;
                bankDetails: string | null;
                email: string;
                phone: string | null;
                hireDate: Date | null;
                active: boolean | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                companyId: string | null;
                passwordHash: string;
                isActive: boolean;
                roleId: string;
            };
        } & {
            type: import("../../generated/index.js").$Enums.ContractType;
            id: string;
            startDate: Date;
            endDate: Date;
            hoursPerDay: number | null;
            employeeId: string;
        };
    } & {
        id: string;
        validated: boolean;
        workedHours: number | null;
        workScheduleId: string;
        date: Date;
    }>;
    static listByEmployee(companyId: string, employeeId: string, startDate?: Date, endDate?: Date): Promise<({
        workSchedule: {
            employee: {
                contractType: import("../../generated/index.js").$Enums.ContractType | null;
                fullName: string;
                position: string | null;
                salaryOrRate: import("../../generated/runtime/library.js").Decimal | null;
                bankDetails: string | null;
                email: string;
                phone: string | null;
                hireDate: Date | null;
                active: boolean | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                companyId: string | null;
                passwordHash: string;
                isActive: boolean;
                roleId: string;
            };
        } & {
            type: import("../../generated/index.js").$Enums.ContractType;
            id: string;
            startDate: Date;
            endDate: Date;
            hoursPerDay: number | null;
            employeeId: string;
        };
    } & {
        id: string;
        validated: boolean;
        workedHours: number | null;
        workScheduleId: string;
        date: Date;
    })[]>;
    static listByCompany(companyId: string, startDate?: Date, endDate?: Date): Promise<({
        workSchedule: {
            employee: {
                contractType: import("../../generated/index.js").$Enums.ContractType | null;
                fullName: string;
                position: string | null;
                salaryOrRate: import("../../generated/runtime/library.js").Decimal | null;
                bankDetails: string | null;
                email: string;
                phone: string | null;
                hireDate: Date | null;
                active: boolean | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                companyId: string | null;
                passwordHash: string;
                isActive: boolean;
                roleId: string;
            };
        } & {
            type: import("../../generated/index.js").$Enums.ContractType;
            id: string;
            startDate: Date;
            endDate: Date;
            hoursPerDay: number | null;
            employeeId: string;
        };
    } & {
        id: string;
        validated: boolean;
        workedHours: number | null;
        workScheduleId: string;
        date: Date;
    })[]>;
    static update(companyId: string, attendanceId: string, data: UpdateAttendanceInput): Promise<{
        workSchedule: {
            employee: {
                contractType: import("../../generated/index.js").$Enums.ContractType | null;
                fullName: string;
                position: string | null;
                salaryOrRate: import("../../generated/runtime/library.js").Decimal | null;
                bankDetails: string | null;
                email: string;
                phone: string | null;
                hireDate: Date | null;
                active: boolean | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                companyId: string | null;
                passwordHash: string;
                isActive: boolean;
                roleId: string;
            };
        } & {
            type: import("../../generated/index.js").$Enums.ContractType;
            id: string;
            startDate: Date;
            endDate: Date;
            hoursPerDay: number | null;
            employeeId: string;
        };
    } & {
        id: string;
        validated: boolean;
        workedHours: number | null;
        workScheduleId: string;
        date: Date;
    }>;
    static validate(companyId: string, attendanceId: string): Promise<{
        workSchedule: {
            employee: {
                contractType: import("../../generated/index.js").$Enums.ContractType | null;
                fullName: string;
                position: string | null;
                salaryOrRate: import("../../generated/runtime/library.js").Decimal | null;
                bankDetails: string | null;
                email: string;
                phone: string | null;
                hireDate: Date | null;
                active: boolean | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                companyId: string | null;
                passwordHash: string;
                isActive: boolean;
                roleId: string;
            };
        } & {
            type: import("../../generated/index.js").$Enums.ContractType;
            id: string;
            startDate: Date;
            endDate: Date;
            hoursPerDay: number | null;
            employeeId: string;
        };
    } & {
        id: string;
        validated: boolean;
        workedHours: number | null;
        workScheduleId: string;
        date: Date;
    }>;
    static bulkCreate(companyId: string, attendances: CreateAttendanceInput[]): Promise<import("../../generated/index.js").Prisma.BatchPayload>;
    static markDailyAttendance(companyId: string, data: MarkDailyAttendanceInput): Promise<{
        message: string;
        markedCount: number;
        alreadyMarkedCount: number;
    }>;
    static getTodayAttendances(companyId: string): Promise<({
        workSchedule: {
            employee: {
                contractType: import("../../generated/index.js").$Enums.ContractType | null;
                fullName: string;
                position: string | null;
                id: string;
            };
        } & {
            type: import("../../generated/index.js").$Enums.ContractType;
            id: string;
            startDate: Date;
            endDate: Date;
            hoursPerDay: number | null;
            employeeId: string;
        };
    } & {
        id: string;
        validated: boolean;
        workedHours: number | null;
        workScheduleId: string;
        date: Date;
    })[]>;
}
//# sourceMappingURL=attendance.service.d.ts.map