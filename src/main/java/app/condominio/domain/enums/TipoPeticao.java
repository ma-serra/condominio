package app.condominio.domain.enums;

public enum TipoPeticao {

	// @formatter:off
	RP("Reparo"),
	RC("Reclamação"),
	SO("Solicitação"),
	AU("Autorização para Obra"),
	RE("Reserva de Área Comum"),
	SU("Sugestão"),
	IN("Informação"),
	OU("Outros");
	// @formatter:on

	private final String nome;

	private TipoPeticao(String nome) {
		this.nome = nome;
	}

	public String getNome() {
		return nome;
	}
}
