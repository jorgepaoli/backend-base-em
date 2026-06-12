class LeituraResponseDTO {
  static fromModel(leitura) {
    if (!leitura) return null;
    return {
      id: leitura.id,
      station_id: leitura.station_id,
      timestamp: leitura.timestamp,
      temperature_c: leitura.temperature_c,
      humidity_pct: leitura.humidity_pct
    };
  }

  static fromModelList(leituras) {
    return leituras.map(this.fromModel);
  }
}

module.exports = LeituraResponseDTO;