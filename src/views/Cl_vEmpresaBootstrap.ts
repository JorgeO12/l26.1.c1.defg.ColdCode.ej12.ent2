import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresaBootstrap implements I_vEmpresa {
  private lblPorcenMujeres: HTMLElement;
  private lblPorcenHombres: HTMLElement;
  private lblSexoMasComun: HTMLElement;
  private lblDifSexo: HTMLElement;
  private lblTotalHombres: HTMLElement;
  private btNuevoEmpleado: HTMLButtonElement;
  private vista: HTMLElement;

  constructor() {
    this.vista = document.getElementById("app-bootstrap") as HTMLElement;
    this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado") as HTMLButtonElement;
    this.lblPorcenMujeres = document.getElementById("body_lblPorcenMujeres") as HTMLElement;
    this.lblPorcenHombres = document.getElementById("body_lblPorcenHombres") as HTMLElement;
    this.lblSexoMasComun = document.getElementById("body_lblSexoMasComun") as HTMLElement;
    this.lblDifSexo = document.getElementById("body_lblDifSexo") as HTMLElement;
    this.lblTotalHombres = document.getElementById("body_lblTotalHombres") as HTMLElement;

  }
  onNuevoEmpleado(callback: () => void): void {
    this.btNuevoEmpleado.onclick = callback;
  }
  reportar(porcenMujeres: number, porcenHombres: number, sexoMasComun: string, difSexo: number, totalHombres: number): void {
    this.lblPorcenMujeres.innerHTML = porcenMujeres.toString();
    this.lblPorcenHombres.innerHTML = porcenHombres.toString();
    this.lblSexoMasComun.innerHTML = sexoMasComun;
    this.lblDifSexo.innerHTML = difSexo.toString();
    this.lblTotalHombres.innerHTML = totalHombres.toString();
  }
}