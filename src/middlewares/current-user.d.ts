import { Request, Response, NextFunction } from "express";
interface UserPayload {
    id: string;
    email: string;
    root: string;
}
declare global {
    namespace Express {
        interface Request {
            currentUser?: UserPayload;
            session: {
                jwt: string;
            } | null;
        }
    }
}
export declare const currentUser: (req: Request, res: Response, next: NextFunction) => void;
export {};
