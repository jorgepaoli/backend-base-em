const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');
const LeituraResponseDTO = require('../dtos/LeituraResponseDTO');
const ApiError = require('../utils/ApiError');
const { Op } = require('sequelize');

class LeituraService {
  
  validate(dto) {
    if (!dto.station_id) throw new ApiError(400, 'station_id é obrigatório.');
    if (!dto.timestamp || isNaN(new Date(dto.timestamp).getTime())) {
      throw new ApiError(400, 'timestamp é obrigatório e deve ser uma data válida.');
    }
    if (isNaN(dto.temperature_c)) throw new ApiError(400, 'temperature_c é obrigatório e deve ser numérico.');
    if (isNaN(dto.humidity_pct) || dto.humidity_pct < 0 || dto.humidity_pct > 100) {
      throw new ApiError(400, 'humidity_pct é obrigatório, numérico e deve estar entre 0 e 100.');
    }
  }

  async create(data) {
    const dto = new LeituraRequestDTO(data);
    this.validate(dto);
    
    const created = await LeituraRepository.create(dto);
    return LeituraResponseDTO.fromModel(created);
  }

  async bulkCreate(dataArray) {
    const dtos = dataArray.map(data => {
      const dto = new LeituraRequestDTO(data);
      this.validate(dto);
      return dto;
    });
    const created = await LeituraRepository.bulkCreate(dtos);
    return created.length;
  }

  async getAll(query) {
    let { page = 1, limit = 20, station_id, data_inicio, data_fim } = query;
    page = parseInt(page);
    limit = parseInt(limit);
    
    const offset = (page - 1) * limit;
    const where = {};

    if (station_id) {
      where.station_id = station_id;
    }

    if (data_inicio || data_fim) {
      where.timestamp = {};
      if (data_inicio) where.timestamp[Op.gte] = new Date(data_inicio);
      if (data_fim) where.timestamp[Op.lte] = new Date(data_fim);
    }

    const result = await LeituraRepository.findAndCountAll({
      where,
      limit,
      offset,
      order: [['timestamp', 'DESC']]
    });

    return {
      data: LeituraResponseDTO.fromModelList(result.rows),
      meta: {
        total: result.count,
        page,
        limit,
        totalPages: Math.ceil(result.count / limit)
      }
    };
  }

  async getById(id) {
    const leitura = await LeituraRepository.findById(id);
    if (!leitura) throw new ApiError(404, 'Leitura não encontrada.');
    return LeituraResponseDTO.fromModel(leitura);
  }

  async update(id, data) {
    const dto = new LeituraRequestDTO(data);
    this.validate(dto);

    // Verifica se existe
    await this.getById(id);

    const updated = await LeituraRepository.update(id, dto);
    return LeituraResponseDTO.fromModel(updated);
  }

  async delete(id) {
    await this.getById(id);
    await LeituraRepository.delete(id);
  }

  async deleteAll() {
    await LeituraRepository.deleteAll();
  }
}

module.exports = new LeituraService();