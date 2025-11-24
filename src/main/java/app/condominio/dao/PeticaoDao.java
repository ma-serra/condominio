package app.condominio.dao;

import java.util.Collection;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.PagingAndSortingRepository;

import app.condominio.domain.Moradia;
import app.condominio.domain.Peticao;

public interface PeticaoDao extends PagingAndSortingRepository<Peticao, Long> {

	List<Peticao> findAllByMoradiaInOrderByDataAberturaDesc(Collection<Moradia> moradias);

	Page<Peticao> findAllByMoradiaInOrderByDataAberturaDesc(Collection<Moradia> moradias, Pageable pagina);

}
