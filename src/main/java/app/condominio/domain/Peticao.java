package app.condominio.domain;

import java.io.Serializable;
import java.time.LocalDate;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.Lob;
import javax.persistence.ManyToOne;
import javax.persistence.Table;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

import app.condominio.domain.enums.StatusPeticao;
import app.condominio.domain.enums.TipoPeticao;

@SuppressWarnings("serial")
@Entity
@Table(name = "peticoes")
public class Peticao implements Serializable, Comparable<Peticao> {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "idpeticao")
	private Long idPeticao;

	@Size(min = 3, max = 100)
	@NotBlank
	private String titulo;

	@Lob
	@NotBlank
	private String descricao;

	@NotNull
	@Enumerated(EnumType.STRING)
	private TipoPeticao tipo;

	@NotNull
	@Enumerated(EnumType.STRING)
	private StatusPeticao status;

	@NotNull
	@Column(name = "dataabertura")
	private LocalDate dataAbertura;

	@Column(name = "datafechamento")
	private LocalDate dataFechamento;

	@Lob
	private String resposta;

	@NotNull
	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "idpessoa")
	private Pessoa pessoa;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "idmoradia")
	private Moradia moradia;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "idusuario")
	private Usuario usuario;

	public Long getIdPeticao() {
		return idPeticao;
	}

	public void setIdPeticao(Long idPeticao) {
		this.idPeticao = idPeticao;
	}

	public String getTitulo() {
		return titulo;
	}

	public void setTitulo(String titulo) {
		this.titulo = titulo;
	}

	public String getDescricao() {
		return descricao;
	}

	public void setDescricao(String descricao) {
		this.descricao = descricao;
	}

	public TipoPeticao getTipo() {
		return tipo;
	}

	public void setTipo(TipoPeticao tipo) {
		this.tipo = tipo;
	}

	public StatusPeticao getStatus() {
		return status;
	}

	public void setStatus(StatusPeticao status) {
		this.status = status;
	}

	public LocalDate getDataAbertura() {
		return dataAbertura;
	}

	public void setDataAbertura(LocalDate dataAbertura) {
		this.dataAbertura = dataAbertura;
	}

	public LocalDate getDataFechamento() {
		return dataFechamento;
	}

	public void setDataFechamento(LocalDate dataFechamento) {
		this.dataFechamento = dataFechamento;
	}

	public String getResposta() {
		return resposta;
	}

	public void setResposta(String resposta) {
		this.resposta = resposta;
	}

	public Pessoa getPessoa() {
		return pessoa;
	}

	public void setPessoa(Pessoa pessoa) {
		this.pessoa = pessoa;
	}

	public Moradia getMoradia() {
		return moradia;
	}

	public void setMoradia(Moradia moradia) {
		this.moradia = moradia;
	}

	public Usuario getUsuario() {
		return usuario;
	}

	public void setUsuario(Usuario usuario) {
		this.usuario = usuario;
	}

	@Override
	public String toString() {
		return titulo;
	}

	@Override
	public int hashCode() {
		final int prime = 31;
		int result = 1;
		result = prime * result + ((idPeticao == null) ? 0 : idPeticao.hashCode());
		return result;
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj) {
			return true;
		}
		if (obj == null) {
			return false;
		}
		if (getClass() != obj.getClass()) {
			return false;
		}
		Peticao other = (Peticao) obj;
		if (idPeticao == null) {
			if (other.idPeticao != null) {
				return false;
			}
		} else if (!idPeticao.equals(other.idPeticao)) {
			return false;
		}
		return true;
	}

	@Override
	public int compareTo(Peticao arg0) {
		return this.dataAbertura.compareTo(arg0.dataAbertura);
	}
}
