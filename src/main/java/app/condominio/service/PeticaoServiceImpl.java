package app.condominio.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.BindingResult;

import app.condominio.dao.PeticaoDao;
import app.condominio.domain.Peticao;
import app.condominio.domain.enums.StatusPeticao;

@Service
@Transactional
public class PeticaoServiceImpl implements PeticaoService {

	@Autowired
	private PeticaoDao peticaoDao;

	@Autowired
	private MoradiaService moradiaService;

	@Override
	public void salvar(Peticao entidade) {
		if (entidade.getIdPeticao() == null) {
			padronizar(entidade);
			peticaoDao.save(entidade);
		}
	}

	@Override
	@Transactional(readOnly = true, propagation = Propagation.SUPPORTS)
	public Peticao ler(Long id) {
		return peticaoDao.findById(id).get();
	}

	@Override
	@Transactional(readOnly = true, propagation = Propagation.SUPPORTS)
	public List<Peticao> listar() {
		return peticaoDao.findAllByMoradiaInOrderByDataAberturaDesc(moradiaService.listar());
	}

	@Override
	public Page<Peticao> listarPagina(Pageable pagina) {
		return peticaoDao.findAllByMoradiaInOrderByDataAberturaDesc(moradiaService.listar(), pagina);
	}

	@Override
	public void editar(Peticao entidade) {
		padronizar(entidade);
		peticaoDao.save(entidade);
	}

	@Override
	public void excluir(Peticao entidade) {
		peticaoDao.delete(entidade);
	}

	@Override
	@Transactional(readOnly = true, propagation = Propagation.SUPPORTS)
	public void validar(Peticao entidade, BindingResult validacao) {
		// VALIDAÇÕES NA INCLUSÃO
		if (entidade.getIdPeticao() == null) {
			// Nenhuma validação específica para inclusão
		}
		// VALIDAÇÕES NA ALTERAÇÃO
		else {
			// Nenhuma validação específica para alteração
		}
		// VALIDAÇÕES EM AMBOS
		// Se tiver data de fechamento não pode ser menor que a abertura
		if (entidade.getDataAbertura() != null && entidade.getDataFechamento() != null
				&& entidade.getDataFechamento().isBefore(entidade.getDataAbertura())) {
			validacao.rejectValue("dataFechamento", "typeMismatch");
		}
	}

	@Override
	@Transactional(readOnly = true, propagation = Propagation.SUPPORTS)
	public void padronizar(Peticao entidade) {
		// Define a data de abertura como hoje se não foi definida
		if (entidade.getDataAbertura() == null) {
			entidade.setDataAbertura(LocalDate.now());
		}
		// Define o status como pendente se não foi definido
		if (entidade.getStatus() == null) {
			entidade.setStatus(StatusPeticao.PE);
		}
	}

}
