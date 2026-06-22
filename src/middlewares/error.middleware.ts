export const errorHandler = (
    err: any,
    req: any,
    res: any,
    next: any
) => {
    return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message,
    });
};