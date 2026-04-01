import type { RegisterOptions } from "react-hook-form";
import type { ProjectFormData } from "../types";

export const projectNameRules: RegisterOptions<ProjectFormData, "projectName"> = {
  required: "El Nombre del Proyecto es obligatorio",
  setValueAs: (value: string) => value.trim(),
  minLength: {
    value: 3,
    message: "Debe tener al menos 3 caracteres",
  },
};

export const clientNameRules: RegisterOptions<ProjectFormData, "clientName"> = {
  required: "El Nombre del Cliente es obligatorio",
  setValueAs: (value: string) => value.trim(),
  minLength: {
    value: 3,
    message: "Debe tener al menos 3 caracteres",
  },
};

export const descriptionNameRules: RegisterOptions<ProjectFormData, "description"> = {
  required: "Una descripción del proyecto es obligatoria",
  setValueAs: (value: string) => value.trim(),
  minLength: {
      value: 10,
      message: "Debe tener al menos 10 caracteres"
  },
};

export const startDateNameRules: RegisterOptions<ProjectFormData, "startDate"> = {
  required: "La fecha de inicio es obligatoria"
};

export const endDateNameRules: RegisterOptions<ProjectFormData, "endDate"> = {
  required: "La fecha de fin es obligatoria",
  validate: (value: string, formValues: ProjectFormData) =>
      !formValues.startDate ||
      value > formValues.startDate ||
      "La fecha de fin debe ser posterior a la de inicio"
};