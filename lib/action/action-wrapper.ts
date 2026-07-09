"use server";

export async function actionWrapper<T>(
    fn: () => Promise<T>
) {
    try {
        const data = await fn();

        return {
            success: true,
            data,
        };
    } catch (error) {
        console.error(error);

        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Something went wrong",
        };
    }
}