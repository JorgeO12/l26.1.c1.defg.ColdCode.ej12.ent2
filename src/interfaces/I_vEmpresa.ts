
export interface I_vEmpresa {

  onNuevoEmpleado(callback: () => void): void;
  reportar(porcenMujeres: number, porcenHombres: number, sexoMasComun: string, difSexo: number, totalHombres: number): void;
}
