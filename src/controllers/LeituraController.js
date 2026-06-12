const LeituraService = require('../services/LeituraService');

class LeituraController {
  async create(req, res, next) {
    try {
      const result = await LeituraService.create(req.body);
      res.status(201).json({
        success: true,
        message: 'Leitura criada com sucesso.',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const result = await LeituraService.getAll(req.query);
      res.status(200).json({
        success: true,
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const result = await LeituraService.getById(req.params.id);
      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const result = await LeituraService.update(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Leitura atualizada com sucesso.',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await LeituraService.delete(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Leitura excluída com sucesso.'
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAll(req, res, next) {
    try {
      await LeituraService.deleteAll();
      res.status(200).json({
        success: true,
        message: 'Todas as leituras foram excluídas com sucesso.'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LeituraController();