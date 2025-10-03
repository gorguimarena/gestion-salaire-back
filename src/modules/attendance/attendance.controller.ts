import type { Request, Response, NextFunction } from "express";
import { AttendanceService } from "./attendance.service.js";
import { AppError } from "../../utils/AppError.js";

export class AttendanceController {
  static getCompanyId(req: Request): string {
    const user = (req as any).user;
    return user.companyId;
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const attendance = await AttendanceService.create(companyId, req.body);
      res.status(201).json(attendance);
    } catch (error) {
      next(error);
    }
  }

  static async listByEmployee(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const { employeeId } = req.params;
      const { startDate, endDate } = req.query;

      if (!employeeId) {
        throw new Error("employeeId is required");
      }

      const start = startDate ? new Date(startDate as string) : undefined;
      const end = endDate ? new Date(endDate as string) : undefined;

      const attendances = await AttendanceService.listByEmployee(companyId, employeeId, start, end);
      res.json(attendances);
    } catch (error) {
      next(error);
    }
  }

  static async listByCompany(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const { startDate, endDate } = req.query;

      const start = startDate ? new Date(startDate as string) : undefined;
      const end = endDate ? new Date(endDate as string) : undefined;

      const attendances = await AttendanceService.listByCompany(companyId, start, end);
      res.json(attendances);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const { id } = req.params;
      if (!id) {
        throw new Error("attendance id is required");
      }
      const attendance = await AttendanceService.update(companyId, id, req.body);
      res.json(attendance);
    } catch (error) {
      next(error);
    }
  }

  static async validate(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const { id } = req.params;
      if (!id) {
        throw new Error("attendance id is required");
      }
      const attendance = await AttendanceService.validate(companyId, id);
      res.json(attendance);
    } catch (error) {
      next(error);
    }
  }

  static async bulkCreate(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const result = await AttendanceService.bulkCreate(companyId, req.body.attendances);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  static async markDailyAttendance(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const result = await AttendanceService.markDailyAttendance(companyId, req.body);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  static async getTodayAttendances(req: Request, res: Response, next: NextFunction) {
    try {
      const companyId = AttendanceController.getCompanyId(req);
      const attendances = await AttendanceService.getTodayAttendances(companyId);
      res.json(attendances);
    } catch (error) {
      next(error);
    }
  }
}
