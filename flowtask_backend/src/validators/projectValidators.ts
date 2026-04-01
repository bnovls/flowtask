import { body, param } from 'express-validator';

// Validaciones de body
export const projectBodyValidators = [
    body('projectName')
        .notEmpty().withMessage('El Nombre del Proyecto es Obligatorio')
        .isLength({ min: 3, max: 50 }).withMessage('El Nombre debe tener entre 3 y 50 caracteres'),

    body('clientName')
        .notEmpty().withMessage('El Nombre del Cliente es Obligatorio')
        .isLength({ min: 3, max: 50 }).withMessage('El Cliente debe tener entre 3 y 50 caracteres'),    

    body('description')
        .notEmpty().withMessage('La Descripción es Obligatoria')
        .isLength({ min: 10, max: 500 }).withMessage('La Descripción debe tener entre 10 y 500 caracteres'),    

    body('startDate')
        .optional({ nullable: true, checkFalsy: true })
        .isISO8601().withMessage('La Fecha de Inicio debe tener un formato válido (YYYY-MM-DD)')
        .toDate(),

    body('endDate')
        .optional({ nullable: true, checkFalsy: true })
        .isISO8601().withMessage('La Fecha de Finalización debe tener un formato válido (YYYY-MM-DD)')
        .toDate()
        .custom((endDateValue, { req }) => {
            const startDateValue = req.body.startDate;
            if(startDateValue && endDateValue && endDateValue < startDateValue) {
                throw new Error('La Fecha de Finalización debe ser posterior a la fecha de Inicio');
            }
            return true;
        }),
];

// Validaciones de parámetro id
export const idValidator = [
    param('id').isMongoId().withMessage('ID no Válido')
];

