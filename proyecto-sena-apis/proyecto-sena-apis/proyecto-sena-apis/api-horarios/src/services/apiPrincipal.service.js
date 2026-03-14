const axios = require('axios');

class ApiPrincipalService {
  constructor() {
    this.baseURL = process.env.API_PRINCIPAL_URL || 'http://localhost:3000/api';
  }

  /**
   * Obtener headers con autenticación
   */
  getHeaders(token) {
    if (!token) {
      throw new Error('Token no proporcionado al servicio.');
    }

    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }

  /**
   * Obtener curso por ID
   */
  async getCurso(token, idCurso) {
    try {
      const response = await axios.get(`${this.baseURL}/cursos/${idCurso}`, {
        headers: this.getHeaders(token)
      });
      return response.data.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return null;
      }
      throw new Error(`Error al obtener curso: ${error.message}`);
    }
  }

  /**
   * Obtener todos los cursos
   */
  async getCursos(token) {
    try {
      const response = await axios.get(`${this.baseURL}/cursos`, {
        headers: this.getHeaders(token)
      });
      return response.data.data;
    } catch (error) {
      throw new Error(`Error al obtener cursos: ${error.message}`);
    }
  }

  /**
   * Obtener ambiente por ID
   */
  async getAmbiente(token, idAmbiente) {
    try {
      const response = await axios.get(`${this.baseURL}/ambientes/${idAmbiente}`, {
        headers: this.getHeaders(token)
      });
      return response.data.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return null;
      }
      throw new Error(`Error al obtener ambiente: ${error.message}`);
    }
  }

  /**
   * Obtener todos los ambientes
   */
  async getAmbientes(token) {
    try {
      const response = await axios.get(`${this.baseURL}/ambientes`, {
        headers: this.getHeaders(token)
      });
      return response.data.data;
    } catch (error) {
      throw new Error(`Error al obtener ambientes: ${error.message}`);
    }
  }

  /**
   * Obtener persona por ID
   */
  async getPersona(token, idPersona) {
    try {
      const response = await axios.get(`${this.baseURL}/personas/${idPersona}`, {
        headers: this.getHeaders(token)
      });
      return response.data.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return null;
      }
      throw new Error(`Error al obtener persona: ${error.message}`);
    }
  }

  /**
   * Obtener personas por cargo (instructor, aprendiz, etc)
   */
  async getPersonasPorCargo(token, cargo) {
    try {
      const response = await axios.get(`${this.baseURL}/personas/cargo/${cargo}`, {
        headers: this.getHeaders(token)
      });
      return response.data.data;
    } catch (error) {
      throw new Error(`Error al obtener ${cargo}s: ${error.message}`);
    }
  }

  /**
   * Validar que una persona sea instructor
   */
  async esInstructor(token, idPersona) {
    try {
      const persona = await this.getPersona(token, idPersona);
      return persona && persona.cargo === 'instructor';
    } catch (error) {
      return false;
    }
  }

  /**
   * Validar que una persona sea aprendiz
   */
  async esAprendiz(token, idPersona) {
    try {
      const persona = await this.getPersona(token, idPersona);
      return persona && persona.cargo === 'aprendiz';
    } catch (error) {
      return false;
    }
  }

  /**
   * Obtener aprendices de un curso
   */
  async getAprendicesCurso(token, idCurso) {
    try {
      const response = await axios.get(`${this.baseURL}/cursos/${idCurso}/aprendices`, {
        headers: this.getHeaders(token)
      });
      return response.data.data;
    } catch (error) {
      throw new Error(`Error al obtener aprendices del curso: ${error.message}`);
    }
  }

}

module.exports = new ApiPrincipalService();