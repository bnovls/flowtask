import { CorsOptions } from 'cors';

export const corsConfig: CorsOptions = {
    origin: function(origin, callback) {
        const whiteList = [process.env.FRONTEND_URL].filter(Boolean);
        // Permitir requests sin origin (Postman, mobile, apps, etc)
        if (!origin) {
            return callback(null, true);
        }

        if(whiteList.includes(origin)) {
            return callback(null, true);
        } 

        return callback(new Error('Error de CORS'));
    }
};