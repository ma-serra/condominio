package app.condominio.controller;

import java.util.List;
import java.util.Optional;

import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.ModelAndView;

import app.condominio.domain.Moradia;
import app.condominio.domain.Peticao;
import app.condominio.domain.Pessoa;
import app.condominio.domain.enums.StatusPeticao;
import app.condominio.domain.enums.TipoPeticao;
import app.condominio.service.MoradiaService;
import app.condominio.service.PessoaService;
import app.condominio.service.PeticaoService;

@Controller
@RequestMapping("sindico/peticoes")
public class PeticaoController {

	@Autowired
	private PeticaoService peticaoService;

	@Autowired
	private MoradiaService moradiaService;

	@Autowired
	private PessoaService pessoaService;

	@ModelAttribute("ativo")
	public String[] ativo() {
		return new String[] { "condominio", "peticoes" };
	}

	@ModelAttribute("tipos")
	public TipoPeticao[] tipos() {
		return TipoPeticao.values();
	}

	@ModelAttribute("status")
	public StatusPeticao[] status() {
		return StatusPeticao.values();
	}

	@ModelAttribute("moradias")
	public List<Moradia> moradias() {
		return moradiaService.listar();
	}

	@ModelAttribute("pessoas")
	public List<Pessoa> pessoas() {
		return pessoaService.listar();
	}

	@GetMapping({ "", "/", "/lista" })
	public ModelAndView getPeticoes(@RequestParam("pagina") Optional<Integer> pagina,
			@RequestParam("tamanho") Optional<Integer> tamanho, ModelMap model) {
		model.addAttribute("peticoes",
				peticaoService.listarPagina(PageRequest.of(pagina.orElse(1) - 1, tamanho.orElse(20))));
		model.addAttribute("conteudo", "peticaoLista");
		return new ModelAndView("fragmentos/layoutSindico", model);
	}

	@GetMapping("/cadastro")
	public ModelAndView getPeticaoCadastro(@ModelAttribute("peticao") Peticao peticao) {
		return new ModelAndView("fragmentos/layoutSindico", "conteudo", "peticaoCadastro");
	}

	@GetMapping("/{idPeticao}/cadastro")
	public ModelAndView getPeticaoEditar(@PathVariable("idPeticao") Long idPeticao, ModelMap model) {
		model.addAttribute("peticao", peticaoService.ler(idPeticao));
		model.addAttribute("conteudo", "peticaoCadastro");
		return new ModelAndView("fragmentos/layoutSindico", model);
	}

	@PostMapping("/cadastro")
	public ModelAndView postPeticaoCadastro(@Valid @ModelAttribute("peticao") Peticao peticao,
			BindingResult validacao) {
		peticaoService.validar(peticao, validacao);
		if (validacao.hasErrors()) {
			peticao.setIdPeticao(null);
			return new ModelAndView("fragmentos/layoutSindico", "conteudo", "peticaoCadastro");
		}
		peticaoService.salvar(peticao);
		return new ModelAndView("redirect:/sindico/peticoes");
	}

	@PutMapping("/cadastro")
	public ModelAndView putPeticaoCadastro(@Valid @ModelAttribute("peticao") Peticao peticao,
			BindingResult validacao, ModelMap model) {
		peticaoService.validar(peticao, validacao);
		if (validacao.hasErrors()) {
			model.addAttribute("conteudo", "peticaoCadastro");
			return new ModelAndView("fragmentos/layoutSindico", model);
		}
		peticaoService.editar(peticao);
		return new ModelAndView("redirect:/sindico/peticoes");
	}

	@DeleteMapping("/excluir")
	public ModelAndView deletePeticaoCadastro(@RequestParam("idObj") Long idObj) {
		peticaoService.excluir(peticaoService.ler(idObj));
		return new ModelAndView("redirect:/sindico/peticoes");
	}
}
