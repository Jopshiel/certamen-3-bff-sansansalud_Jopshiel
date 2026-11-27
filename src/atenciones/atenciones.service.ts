import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import axios, { AxiosError } from 'axios';
import { AtencionApiDto } from './dto/atencion-api.dto';

@Injectable()
export class AtencionesService {
  private readonly baseUrl = process.env.MOCKOON_URL || 'http://localhost:3001';

  /**
   * Obtiene todas las atenciones médicas desde la API central Mockoon
   */
  async findAll(): Promise<AtencionApiDto[]> {
    try {
      const response = await axios.get<AtencionApiDto[]>(`${this.baseUrl}/api/atenciones`, {
        timeout: 5000,
      });
      return response.data;
    } catch (error) {
      this.handleAxiosError(error);
    }
  }

  /**
   * Obtiene una atención médica por su ID desde la API central Mockoon
   */
  async findById(id: string): Promise<AtencionApiDto> {
    try {
      const response = await axios.get<AtencionApiDto>(`${this.baseUrl}/api/atenciones/${id}`, {
        timeout: 5000,
      });
      return response.data;
    } catch (error) {
      this.handleAxiosError(error, id);
    }
  }

  /**
   * Manejo centralizado y semántico de errores HTTP de Axios
   */
  private handleAxiosError(error: any, id?: string): never {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      if (axiosError.response && axiosError.response.status === 404) {
        throw new NotFoundException(`Atención médica con ID ${id || ''} no encontrada`);
      }
    }
    // Para cualquier otro fallo de red, caída del servidor o 500:
    throw new InternalServerErrorException(
      'Error de comunicación con el servicio hospitalario externo'
    );
  }
}
