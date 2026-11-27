import { Injectable } from '@nestjs/common';
import { AtencionApiDto } from '../dto/atencion-api.dto';
import { AtencionFrontendDto } from '../dto/atencion-frontend.dto';

@Injectable()
export class AtencionMapper {
  /**
   * Formatea un nombre y apellido al formato: "Inicial. Apellido" (ej: Constanza Valenzuela -> C. Valenzuela)
   */
  private formatNombre(nombre: string, apellido: string): string {
    if (!nombre) return apellido || '';
    const inicial = nombre.trim().charAt(0).toUpperCase();
    return `${inicial}. ${apellido ? apellido.trim() : ''}`;
  }

  /**
   * Normaliza la especialidad a minúsculas
   */
  private formatEspecialidad(especialidad: string): string {
    return especialidad ? especialidad.trim().toLowerCase() : '';
  }

  /**
   * Calcula el copago según la previsión del paciente:
   * FONASA: 20%
   * ISAPRE: 30%
   * PARTICULAR: 100%
   */
  
  /* Un comentario xd gracias profesor, seba apresio mucho sus clases y perdon por no habre ido a casi ninguna presencial, pero tome devOps y FrondEnd y me gustaron ambas asignaturas */ 

  private calcularCopago(valorConsulta: number, prevision: string): number {
    const valor = Number(valorConsulta) || 0;
    const prev = (prevision || '').toUpperCase().trim();

    switch (prev) {
      case 'FONASA':
        return Math.round(valor * 0.20);
      case 'ISAPRE':
        return Math.round(valor * 0.30);
      case 'PARTICULAR':
      default:
        return Math.round(valor * 1.00);
    }
  }

  /**
   * Transforma una AtencionApi en AtencionFrontend reducida y optimizada
   */
  public toFrontendDto(apiData: AtencionApiDto): AtencionFrontendDto {
    return {
      id: apiData.id,
      paciente: this.formatNombre(apiData.pacienteNombre, apiData.pacienteApellido),
      medico: this.formatNombre(apiData.medicoNombre, apiData.medicoApellido),
      especialidad: this.formatEspecialidad(apiData.especialidad),
      fechaHora: apiData.fechaHora,
      prevision: apiData.prevision,
      copago: this.calcularCopago(apiData.valorConsulta, apiData.prevision),
      estado: apiData.estado,
    };
  }

  /**
   * Transforma un arreglo de AtencionApi
   */
  public toFrontendDtoList(apiDataList: AtencionApiDto[]): AtencionFrontendDto[] {
    if (!Array.isArray(apiDataList)) {
      return [];
    }
    return apiDataList.map((item) => this.toFrontendDto(item));
  }
}
