const Leitura = require('../models/Leitura');
const { Op } = require('sequelize');

class LeituraRepository {
  async create(data) {
    return await Leitura.create(data);
  }

  async bulkCreate(dataArray) {
    return await Leitura.bulkCreate(dataArray);
  }

  async findAndCountAll(queryOptions) {
    return await Leitura.findAndCountAll(queryOptions);
  }

  async findById(id) {
    return await Leitura.findByPk(id);
  }

  async update(id, data) {
    await Leitura.update(data, { where: { id } });
    return this.findById(id);
  }

  async delete(id) {
    return await Leitura.destroy({ where: { id } });
  }

  async deleteAll() {
    return await Leitura.destroy({
      where: {},
      truncate: true,
      restartIdentity: true
    });
  }
}

module.exports = new LeituraRepository();