package app.condominio.domain.enums;

public enum StatusPeticao {

	// @formatter:off
	PE("Pendente"),
	AN("Em Análise"),
	AP("Aprovada"),
	RE("Rejeitada"),
	CO("Concluída"),
	CA("Cancelada");
	// @formatter:on

	private final String nome;

	private StatusPeticao(String nome) {
		this.nome = nome;
	}

	public String getNome() {
		return nome;
	}
}
