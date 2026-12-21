// Tramare Móveis — scripts do site
// Arquivo externo gerado a partir do código atual do Webflow.
// O preloader inicial, os estilos CSS e o GTM noscript permanecem no Webflow.

// ===== SCRIPT ORIGINAL 2 =====
{
document.addEventListener("DOMContentLoaded", function () {

  const filter = document.getElementById("category-filter");
  const homeContainer = document.querySelector(".home-produtos-container");
  const produtosContainer = document.querySelector(".container-new-duplicado");
  const left = document.querySelector(".arrow.left");
  const right = document.querySelector(".arrow.right");

  if (!filter || !homeContainer || !produtosContainer) return;

  function normalizar(texto) {
    return texto
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function textoSelecionado() {
    return normalizar(
      filter.options[filter.selectedIndex].textContent
    );
  }

  function resetScroll() {
    document
      .querySelectorAll(".collection-list-wrapper")
      .forEach(function(wrapper) {
        wrapper.scrollLeft = 0;
      });
  }

  function aplicarFiltro() {

    const valor = textoSelecionado();
    const isTodas = valor === "todas";
    console.log("Categoria selecionada:", valor);

    const produtosList =
      produtosContainer.querySelector(".produtos-list");

    const itens =
      produtosContainer.querySelectorAll(".w-dyn-item");
    console.log("Total de produtos:", itens.length);
console.log("Categorias encontradas:", 
  [...itens].map(item => 
    item.querySelector(".produto-categoria-dado")?.textContent.trim()
  )
);

    if (isTodas) {
      homeContainer.style.setProperty("display", "block", "important");
      produtosContainer.style.setProperty("display", "none", "important");
      if (left) left.style.display = "flex";
      if (right) right.style.display = "flex";
      resetScroll();
      return;
    }

    let encontrou = false;

    itens.forEach(function(item) {
      const categoriaEl = item.querySelector(".produto-categoria-dado");

      if (!categoriaEl) {
        item.style.setProperty("display", "none", "important");
        return;
      }

      const categoria = normalizar(categoriaEl.textContent);

      if (categoria === valor) {
        item.style.removeProperty("display");
        encontrou = true;
      } else {
        item.style.setProperty("display", "none", "important");
      }
    });

    if (encontrou) {
      homeContainer.style.setProperty("display", "none", "important");
      produtosContainer.style.setProperty("display", "block", "important");
      if (produtosList) {
        produtosList.style.removeProperty("display");
        produtosList.style.removeProperty("width");
      }
    } else {
      homeContainer.style.setProperty("display", "none", "important");
      produtosContainer.style.setProperty("display", "block", "important");
    }

    if (left) left.style.display = "none";
    if (right) right.style.display = "none";

    resetScroll();
  }

  function aplicarFiltroComDelay() {
    aplicarFiltro();
    setTimeout(aplicarFiltro, 100);
    setTimeout(aplicarFiltro, 300);
  }

  aplicarFiltroComDelay();

  filter.addEventListener("change", aplicarFiltroComDelay);

  homeContainer.addEventListener("click", function(event) {
    const card = event.target.closest(".w-dyn-item");
    if (!card || !homeContainer.contains(card)) return;

    const nomeEl = card.querySelector(".categoria-capa-nome");

if (!nomeEl) {
  console.log("Nome da categoria não encontrado no card");
  return;
}

console.log("Categoria clicada:", nomeEl.textContent.trim());

    const nome = normalizar(nomeEl.textContent);
    const equivalencias = {
  mesa: "mesas",
  mesas: "mesa",
  cadeira: "cadeiras",
  cadeiras: "cadeira"
};

    const opcao = Array.from(filter.options).find(function(opt) {
      const texto = normalizar(opt.textContent);
      const valor = normalizar(opt.value);
      return texto === nome || valor === nome ||
        texto === equivalencias[nome] || valor === equivalencias[nome];
    });

    if (!opcao) {
      console.warn("Categoria não encontrada no seletor:", nome);
      return;
    }

    event.preventDefault();
    filter.value = opcao.value;
    aplicarFiltroComDelay();
  });

});
}

// ===== SCRIPT ORIGINAL 3 =====
{
window.addEventListener("load", function () {
  const preloader = document.querySelector(".preloader");

  setTimeout(function() {
    document.querySelectorAll(".collection-list-wrapper").forEach(function(wrapper) {
      wrapper.scrollLeft = 0;
    });
  }, 1000);

  if (preloader) {
    setTimeout(function() {
      preloader.style.opacity = "0";
      preloader.style.pointerEvents = "none";
    }, 3200);

    setTimeout(function() {
      preloader.style.display = "none";
    }, 3800);
  }
});
}

// ===== SCRIPT ORIGINAL 4 =====
{
document.addEventListener("DOMContentLoaded", function () {

  const modal = document.querySelector(".product-modal");
  const closeBtn = document.querySelector(".close-modal");
  const modalImg = document.querySelector(".modal-image");

  if (modalImg && !modalImg.parentElement.classList.contains("modal-image-wrapper")) {
    const wrapper = document.createElement("div");
    wrapper.className = "modal-image-wrapper";
    modalImg.parentElement.insertBefore(wrapper, modalImg);
    wrapper.appendChild(modalImg);
  }

  const modalTitle = document.querySelector(".modal-title");
  const modalDescription = document.querySelector(".modal-description");
  const prevBtn = document.querySelector(".prev-image");
  const nextBtn = document.querySelector(".next-image");
  const modalDots = document.querySelector(".modal-dots");

  if (!modal || !closeBtn || !modalImg || !prevBtn || !nextBtn) return;
  // POSICIONA AS SETAS DENTRO DA ÁREA DA IMAGEM
const imageWrapper = modalImg.closest(".modal-image-wrapper");

if (imageWrapper) {
  imageWrapper.style.setProperty("position", "relative", "important");

  imageWrapper.appendChild(prevBtn);
  imageWrapper.appendChild(nextBtn);

  prevBtn.style.setProperty("position", "absolute", "important");
  prevBtn.style.setProperty("left", "70px", "important");
  prevBtn.style.setProperty("right", "auto", "important");
  prevBtn.style.setProperty("top", "50%", "important");
  prevBtn.style.setProperty("transform", "translateY(-50%)", "important");

  nextBtn.style.setProperty("position", "absolute", "important");
  nextBtn.style.setProperty("right", "12px", "important");
  nextBtn.style.setProperty("left", "auto", "important");
  nextBtn.style.setProperty("top", "50%", "important");
  nextBtn.style.setProperty("transform", "translateY(-50%)", "important");
}
  let modalCores = null;

  if (modalDescription) {
    modalCores = document.createElement("div");
    modalCores.className = "modal-cores";
    modalDescription.insertAdjacentElement("afterend", modalCores);
  }

  let imagens = [];
  let imagensOrigem = [];
  let imagemAtual = 0;

  function trocarImagem(src) {
    modalImg.removeAttribute("srcset");
    modalImg.removeAttribute("sizes");
    modalImg.style.setProperty("background", "transparent", "important");
    modalImg.src = src;
  }

  function atualizarDots() {
    if (!modalDots) return;
    modalDots.innerHTML = "";

    imagens.forEach(function(_, index) {
      const dot = document.createElement("div");
      dot.classList.add("modal-dot");

      if (index === imagemAtual) {
        dot.classList.add("active");
      }

      dot.addEventListener("click", function(e) {
        e.stopPropagation();
        imagemAtual = index;
        trocarImagem(imagens[imagemAtual]);
        atualizarDots();
      });

      modalDots.appendChild(dot);
    });
  }

  document.addEventListener("click", function(e) {
    const trigger = e.target.closest(".produto-trigger");
    if (!trigger) return;

    imagens = [];
    imagensOrigem = [];

    const img1 = trigger.querySelector(".produto-img1");
    const img2 = trigger.querySelector(".produto-img2");
    const img3 = trigger.querySelector(".produto-img3");
    const img4 = trigger.querySelector(".produto-img4");

    const nome = trigger.querySelector(".produto-nome-hidden");
    const descricao = trigger.querySelector(".produto-descricao-hidden");

    [img1, img2, img3, img4].forEach(function(img) {
      if (!img) return;

      const src = img.currentSrc || img.src;

      if (src &&
          !src.includes("placeholder") &&
          !src.includes("uploads-ssl.webflow.com/placeholder") &&
          !src.includes("assets.website-files.com/img/placeholder") &&
          !src.includes("data:image") &&
          !src.includes("about:blank")) {
        imagens.push(src);
        imagensOrigem.push(img === img1);
      }
    });

    const setasModal = document.querySelectorAll(".prev-image, .next-image");
    setasModal.forEach(seta => {
      seta.style.setProperty("display", imagens.length > 1 ? "flex" : "none", "important");
    });

    if (imagens.length === 0) return;

    imagemAtual = 0;
    trocarImagem(imagens[0]);
    atualizarDots();

        // TÍTULO
    if (modalTitle && nome) {
      const nomeCompleto = nome.textContent.trim();
      const partes = nomeCompleto.split(/\s+/);
      modalTitle.innerHTML = "";
      modalTitle.style.setProperty("display", "block", "important");
      modalTitle.style.setProperty("visibility", "visible", "important");

      const primeiraParte = document.createElement("span");
      primeiraParte.textContent = partes.shift();
      primeiraParte.style.fontWeight = "400";
      modalTitle.appendChild(primeiraParte);

      if (partes.length) {
        const modelo = document.createElement("strong");
        modelo.textContent = " " + partes.join(" ");
        modelo.style.fontWeight = "700";
        modalTitle.appendChild(modelo);
      }
    }
      // FORÇA FONTE DO TÍTULO
  if (modalTitle) {
    modalTitle.style.setProperty("font-size", "30px", "important");
    modalTitle.style.setProperty("line-height", "1.2", "important");
    modalTitle.style.setProperty("font-weight", "400", "important");
    modalTitle.style.setProperty("font-family", '"Fonte Alumixx Tramare", sans-serif', "important");
    modalTitle.style.setProperty("letter-spacing", "normal", "important");
  }

  // FORÇA FONTE DA DESCRIÇÃO
if (modalDescription) {
  modalDescription.style.setProperty("font-size", "15px", "important");
  modalDescription.style.setProperty("line-height", "1.65", "important");
  modalDescription.style.setProperty("font-weight", "500", "important");
  modalDescription.style.setProperty("font-family", "Arial, Helvetica, sans-serif", "important");
  modalDescription.style.setProperty("color", "#333", "important");
}
    if (modalDescription && descricao) {
      modalDescription.innerHTML = descricao.innerHTML;
      modalDescription.style.display = "block";
    }

  // FORÇA FONTE DE CORES DISPONÍVEIS
if (modalCores) {
  modalCores.style.setProperty("font-family", "Arial, Helvetica, sans-serif", "important");
  modalCores.style.setProperty("font-weight", "700", "important");
}   
   
  // CORES + WHATSAPP
  if (modalCores) {
    const coresHidden = trigger.querySelector(".produto-cores-hidden");
    const textoCores = coresHidden ? coresHidden.textContent.trim() : "";

    const cores = textoCores
      .split(",")
      .map(c => c.trim())
      .filter(c => /^#[0-9a-f]{6}$/i.test(c));

    const itemProduto = trigger.closest(".w-dyn-item");
    const categoriaEl = itemProduto
      ? itemProduto.querySelector(".produto-categoria-dado")
      : null;

    const normalizarCategoria = texto => (texto || "")
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const isBalancos = normalizarCategoria(
      categoriaEl ? categoriaEl.textContent : ""
    ) === "balancos";

    const isBanquetas = normalizarCategoria(
      categoriaEl ? categoriaEl.textContent : ""
    ) === "banquetas";

    const isCadeiras = normalizarCategoria(
  categoriaEl ? categoriaEl.textContent : ""
) === "cadeiras";

    const isChaises = normalizarCategoria(
      categoriaEl ? categoriaEl.textContent : ""
    ) === "chaises";

    const isEspreguicadeiras = normalizarCategoria(
  categoriaEl ? categoriaEl.textContent : ""
) === "espreguicadeiras";

    const cidadesBalancos = [
      {
        nome: "Umuarama",
        link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3-aac5-4917923cce24/1c41dda7-2365-478f-9f82-4f9415aa3542"
      },
      {
        nome: "Cascavel",
        link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/5355f70a-ca76-4791-9429-a140fed57f99"
      },
      {
        nome: "Francisco Beltrão",
        link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44ef-a7d0-6df8bb2da38c/2ee849ea-b05a-4e1c-879f-0c78c1d26bcd"
      },
      {
        nome: "Foz",
        link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70-a282-47be973b5641/b1189000-d587-4fb1-8af8-5463cdc3ea87"
      },
      {
        nome: "Maringá",
        link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/b5a5637f-0e92-477b-a759-ec1701480049"
      },
      {
        nome: "Chapecó",
        link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/a405815f-5265-4db3-8cbc-ced165b93b5d"
      },
      {
        nome: "Campo Grande",
        link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972e-bcad8cea60ad/f934b53c-6fdb-4c86-9ea1-457c9b8abbb6"
      },
      {
        nome: "Dourados",
        link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/f39bb82d-454c-4635-8233-a13ffc788f1b"
      }
    ];

    const cidadesBanquetas = [
  {
    nome: "Umuarama",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/c56acdca-e18e-4372-a8af-c2fb91b9ba44"
  },
  {
    nome: "Cascavel",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31b228-20fe1edcf525/29a88eca-f5fb-45d7-946f-17f54fa39c0a"
  },
  {
    nome: "Francisco Beltrão",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/013925f6-a79d-4d54-a95b-3c8dab5deb16"
  },
  {
    nome: "Foz",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70a282-47be973b5641/4acf508a-3a16-444a-8d9b-8397644e4183"
  },
  {
    nome: "Maringá",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/4d7f86dc-c8cb-46d4-92a9-e7b2774f0e3e"
  },
  {
    nome: "Chapecó",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25b74c3b7da880/8efbb347-000a-420b-9f51-3accdabbf3cd"
  },
  {
    nome: "Campo Grande",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/d971180f-3c97-46d6-84c7-2f241da68bac"
  },
  {
    nome: "Dourados",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174b00f-11d8c2e75ca5/3c36548d-d5fa-412c-8729-14679a88827f"
  }
];

    const cidadesCadeiras = [
  {
    nome: "Umuarama",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3-aac5-4917923cce24/d2d37b6f-f06b-4a64-bd0c-c3198e322dfb"
  },
  {
    nome: "Cascavel",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/88f5cfab-3d2a-4803-a7b8-bd7ecd60585b"
  },
  {
    nome: "Francisco Beltrão",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44ef-a7d0-6df8bb2da38c/61e12433-eab8-4c6f-96a8-5deef5f8d066"
  },
  {
    nome: "Foz",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70-a282-47be973b5641/0a886911-3e62-4409-88b1-22c53154cabf"
  },
  {
    nome: "Maringá",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/169519a5-1d45-4575-91bf-087974513de4"
  },
  {
    nome: "Chapecó",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/ba57b9e3-1b41-4705-941a-d3beeacabd03"
  },
  {
    nome: "Campo Grande",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/15f63837-f7fe-4910-8e02-0d9743af8b70"
  },
  {
    nome: "Dourados",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/284a16e9-7df5-4cf0-a290-46500f199666"
  }
];

    const cidadesChaises = [
  {
    nome: "Umuarama",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/a4c0ceaf-065f-4d6b-bb58-bfdbd4b29d71"
  },
  {
    nome: "Cascavel",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31b228-20fe1edcf525/14ddb9d8-9f06-4790-a1b6-e12414933335"
  },
  {
    nome: "Francisco Beltrão",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/7bb8b366-92a5-4fa0-a4c6-2a98cb47f5c0"
  },
  {
    nome: "Foz",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70a282-47be973b5641/27e2477c-ba52-4819-8769-f15d89a2c579"
  },
  {
    nome: "Maringá",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/d4515c9b-bbc2-4b4d-bc31-5a6d10e76c38"
  },
  {
    nome: "Chapecó",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25b74c3b7da880/4bc3f567-2d67-47f8-93eb-f0330d803c38"
  },
  {
    nome: "Campo Grande",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/b53abb99-0a39-4904-8c58-3340d5f5172a"
  },
  {
    nome: "Dourados",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/ed4f46bf-d694-4ccf-a7a7-4f02067ac99a"
  }
];

    const cidadesEspreguicadeiras = [
  {
    nome: "Umuarama",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/6f4f4c11-7b19-4515-8ccf-25cb237d7d66"
  },
  {
    nome: "Cascavel",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/ee3d2715-5666-48dd-a5d9-cb40bd8db594"
  },
  {
    nome: "Francisco Beltrão",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/96857e94-ba69-4488-ab59-2ec4860e52a4"
  },
  {
    nome: "Foz",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70a282-47be973b5641/78fd6e2d-382d-4ba0-a1b3-e8e6eaeccae5"
  },
  {
    nome: "Maringá",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/91bee0be-2a23-4098-a081-dd0ccdb149f0"
  },
  {
    nome: "Chapecó",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/ede8dd6f-232f-4cec-9316-53c5cb5b0eb6"
  },
  {
    nome: "Campo Grande",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/73e91e74-bbdc-4e9c-a377-68e665ac85d0"
  },
  {
    nome: "Dourados",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174b00f-11d8c2e75ca5/0d19a710-c1a5-4931-b33a-3b64ec2cc1b4"
  }
];
    
    modalCores.innerHTML = "";

    if (cores.length > 0) {
      const titulo = document.createElement("div");
      titulo.className = "modal-cores-titulo";
      titulo.textContent = "Cores disponíveis:";

      const lista = document.createElement("div");
      lista.className = "modal-cores-lista";

      cores.forEach(cor => {
        const bolinha = document.createElement("span");
        bolinha.className = "modal-cor";
        bolinha.style.backgroundColor = cor;
        lista.appendChild(bolinha);
      });

      modalCores.appendChild(titulo);
      modalCores.appendChild(lista);
    }

if (isBalancos || isBanquetas || isCadeiras || isChaises || isEspreguicadeiras) {
  const componente = document.createElement("div");
  componente.className = "whatsapp-lojas-componente";
  componente.style.setProperty("width", "230px", "important");
componente.style.setProperty("max-width", "230px", "important");
componente.style.setProperty("margin", "0", "important");
componente.style.setProperty("align-self", "flex-start", "important");
  
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "whatsapp-lojas-botao whatsapp-modal-botao";
  botao.style.setProperty("width", "230px", "important");
  botao.style.setProperty("height", "42px", "important");
  botao.style.setProperty("min-height", "42px", "important");
  botao.style.setProperty("font-size", "15px", "important");
  botao.style.setProperty("font-weight", "500", "important");

botao.style.setProperty("padding", "0 35px 0 12px", "important");
  botao.innerHTML = `
  <span style="display:flex; align-items:center; justify-content:center; gap:8px; white-space:nowrap;">
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.26-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.85 9.85 0 1 1 8.37 4.61Zm5.41-7.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.37.2 1.89.12.58-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
    <span>Converse no WhatsApp</span>
  </span>
`;
  botao.setAttribute("aria-expanded", "false");

  const seta = document.createElement("span");
  seta.className = "whatsapp-lojas-seta";
  botao.appendChild(seta);
  seta.style.setProperty("right", "12px", "important");

  const menu = document.createElement("div");
  menu.className = "whatsapp-lojas-menu";
  menu.style.setProperty("width", "230px", "important");
  menu.style.setProperty("min-width", "230px", "important");
  menu.style.setProperty("max-width", "230px", "important");
  menu.style.setProperty("top", "42px", "important");

  const cidadesAtuais = isEspreguicadeiras
  ? cidadesEspreguicadeiras
  : isChaises
    ? cidadesChaises
    : isCadeiras
      ? cidadesCadeiras
      : isBanquetas
        ? cidadesBanquetas
        : cidadesBalancos;
  cidadesAtuais.forEach(cidade => {
    const link = document.createElement("a");
    link.className = "whatsapp-loja";
    link.href = cidade.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = cidade.nome;
    menu.appendChild(link);
  });

  botao.addEventListener("click", function(e) {
    e.preventDefault();
    e.stopPropagation();

    const aberto = componente.classList.toggle("aberto");

    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  menu.addEventListener("click", function(e) {
    e.stopPropagation();
  });

  componente.appendChild(botao);
  componente.appendChild(menu);
  modalCores.appendChild(componente);

} else {
  const botaoWhatsApp = document.createElement("a");
  botaoWhatsApp.className = "whatsapp-modal-botao";
  botaoWhatsApp.href = "COLE_AQUI_O_LINK_DO_WHATSAPP";
  botaoWhatsApp.target = "_blank";
  botaoWhatsApp.rel = "noopener noreferrer";
  botaoWhatsApp.innerHTML = `
    <span>Converse no WhatsApp</span>
  `;
  modalCores.appendChild(botaoWhatsApp);
}

    if (isBalancos || isBanquetas || isCadeiras || isChaises || isEspreguicadeiras) {
      modalCores.style.display = "flex";
      modalCores.style.flexDirection = "column";
    } else {
      modalCores.style.display = "none";
    }
  }

    modal.style.setProperty("display", "flex", "important");
  });

  closeBtn.addEventListener("click", function() {
    modal.style.setProperty("display", "none", "important");
  });

  nextBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    if (imagens.length <= 1) return;
    imagemAtual = (imagemAtual + 1) % imagens.length;
    trocarImagem(imagens[imagemAtual]);
    atualizarDots();
  });

  prevBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    if (imagens.length <= 1) return;
    imagemAtual = (imagemAtual - 1 + imagens.length) % imagens.length;
    trocarImagem(imagens[imagemAtual]);
    atualizarDots();
  });

  let touchStartX = 0;
  let touchEndX = 0;

  modalImg.addEventListener("touchstart", function(e) {
    if (window.innerWidth > 768) return;
    touchStartX = e.changedTouches[0].screenX;
  });

  modalImg.addEventListener("touchend", function(e) {
    if (window.innerWidth > 768) return;
    touchEndX = e.changedTouches[0].screenX;
    const distancia = touchStartX - touchEndX;
    if (Math.abs(distancia) < 50) return;
    if (imagens.length <= 1) return;

    if (distancia > 0) {
      imagemAtual = (imagemAtual + 1) % imagens.length;
    } else {
      imagemAtual = (imagemAtual - 1 + imagens.length) % imagens.length;
    }

    trocarImagem(imagens[imagemAtual]);
    atualizarDots();
  });

});
}

// ===== SCRIPT ORIGINAL 5 =====
{
(function () {
  function normalizar(texto) {
    return (texto || "")
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function isSofa() {
    const filtro = document.getElementById("category-filter");
    if (!filtro) return false;
    const cat = normalizar(filtro.options[filtro.selectedIndex].textContent);
    return cat.includes("sofa");
  }

  function aplicarSofa() {
    const sofa = isSofa();
    document.body.classList.toggle("categoria-sofa", sofa);

    const lista = document.querySelector(".container-new-duplicado .produtos-list");
    if (!lista) return;

    if (sofa) {
      // Força 1 coluna e imagem grande
      lista.style.setProperty("display", "grid", "important");
      lista.style.setProperty("grid-template-columns", "1fr", "important");
      lista.style.setProperty("width", "100%", "important");
      lista.style.setProperty("max-width", "none", "important");
      lista.style.setProperty("justify-items", "center", "important");
      lista.style.setProperty("gap", "40px", "important");

      document.querySelectorAll(".container-new-duplicado .produto-trigger").forEach(function(trigger) {
       trigger.style.setProperty("width", "100%", "important");
trigger.style.setProperty("max-width", "1800px", "important");

        const img = trigger.querySelector(".image-19-copy, .produto-img1");
        if (img) {
          img.style.setProperty("display", "block", "important");
          img.style.setProperty("width", "100%", "important");
          img.style.setProperty("height", "620px", "important");
          img.style.setProperty("min-height", "620px", "important");
          img.style.setProperty("max-height", "620px", "important");
          img.style.setProperty("object-fit", "cover", "important");
          img.style.setProperty("object-position", "center", "important");
          img.style.setProperty("border-radius", "16px", "important");
          img.style.setProperty("width", "100%", "important");
          img.style.setProperty("max-width", "1800px", "important");
          img.style.setProperty("min-width", "0", "important");
         img.style.setProperty("margin", "0 auto", "important");

        }

        // Esconde as outras imagens
        trigger.querySelectorAll("img").forEach(function(other) {
          if (other !== img) {
            other.style.setProperty("display", "none", "important");
            other.style.setProperty("visibility", "hidden", "important");
            other.style.setProperty("width", "0", "important");
            other.style.setProperty("height", "0", "important");
            other.style.setProperty("position", "absolute", "important");
          }
        });
      });
    }
  }

  // Roda várias vezes para vencer o outro script
  function rodar() {
    setTimeout(aplicarSofa, 100);
    setTimeout(aplicarSofa, 400);
    setTimeout(aplicarSofa, 800);
    setTimeout(aplicarSofa, 1500);
  }

  document.addEventListener("change", function(e) {
    if (e.target.id === "category-filter") rodar();
  });

  document.addEventListener("click", function(e) {
    if (e.target.closest(".home-produtos-container .w-dyn-item")) rodar();
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", rodar);
  } else {
    rodar();
  }

  // Observa para reaplicar se o outro script mexer
  const container = document.querySelector(".container-new-duplicado");
  if (container) {
    new MutationObserver(function() {
      if (isSofa()) setTimeout(aplicarSofa, 50);
    }).observe(container, { childList: true, subtree: true, attributes: true });
  }
})();
}

// ===== SCRIPT ORIGINAL 6 =====
{
document.addEventListener("DOMContentLoaded", function () {
  function adicionarInformacoesCapas() {
    document.querySelectorAll(".produto-trigger").forEach(function(trigger) {
      if (trigger.querySelector(".produto-card-info")) return;

      const nome = trigger.querySelector(".produto-nome-hidden");
      if (!nome) return;

      const info = document.createElement("div");
      info.className = "produto-card-info";

      const titulo = document.createElement("div");
      titulo.className = "produto-card-nome";
      const partes = nome.textContent.trim().split(/\s+/);

      const primeiraPalavra = document.createElement("span");
      primeiraPalavra.textContent = partes.shift() + " ";

      const modelo = document.createElement("strong");
      modelo.textContent = partes.join(" ");

      titulo.appendChild(primeiraPalavra);
      titulo.appendChild(modelo);

      const texto = document.createElement("div");
      texto.className = "conheca-produto";
      texto.textContent = "Conheça o produto";

      info.appendChild(titulo);
      info.appendChild(texto);

      trigger.appendChild(info);
    });
  }

  adicionarInformacoesCapas();

  const observador = new MutationObserver(adicionarInformacoesCapas);
  observador.observe(document.body, {
    childList: true,
    subtree: true
  });
});
}

// ===== SCRIPT ORIGINAL 7 =====
{
document.addEventListener("DOMContentLoaded", function () {
  const ordemCategorias = {
    "Balanços": [
      "BALANÇO KYOTO",
      "BALANÇO PÉTALAS",
      "BALANÇO BORA BORA",
      "BALANÇO PITOHUI",
      "BALANÇO NINHO PIMPÃO"
    ],
    "Banquetas": [
      "BANQUETA VILLA MAR",
      "BANQUETA TULUM",
      "BANQUETA SICÍLIA",
      "BANQUETA VIVARE",
      "BANQUETA ILHA BELA",
      "BANQUETA AZALÉIA",
      "BANQUETA CORAL",
      "BANQUETA DUNA",
      "BANQUETA GUARAPÓ",
      "BANQUETA DALLAS"
    ],
    "Cadeiras": [
      "CADEIRA TULUM",
      "CADEIRA VINALES",
      "CADEIRA VILLA MAR",
      "POLTRONA ORLA",
      "CADEIRA CORAL",
      "CADEIRA CORAL PLUS",
      "CADEIRA ILHA BELA",
      "CADEIRA DUNA",
      "CADEIRA AZALÉIA",
      "CADEIRA IRLANDA",
      "CADEIRA BRISA",
      "CADEIRA SICÍLIA",
      "CADEIRA VIVARE",
      "CADEIRA BARCELONA"
    ]
  };

  function normalizar(texto) {
    return (texto || "")
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function isSofa() {
    const filtro = document.getElementById("category-filter");
    if (!filtro) return false;
    const cat = normalizar(filtro.options[filtro.selectedIndex].textContent);
    return cat.includes("sofa");
  }

  function ordenarProdutos(lista) {
    if (!lista) return;
    const itens = Array.from(lista.children);
    const novaOrdem = [...itens];

    Object.entries(ordemCategorias).forEach(([categoria, ordem]) => {
      const posicoes = [];
      const produtos = [];
      itens.forEach((item, indice) => {
        const categoriaItem = item.querySelector(".produto-categoria-dado")?.textContent.trim();
        if (categoriaItem === categoria) {
          posicoes.push(indice);
          produtos.push(item);
        }
      });
      const ordenados = produtos
        .map((item, indice) => ({
          item,
          indice,
          nome: item.querySelector(".produto-nome-hidden")?.textContent.trim().toUpperCase() || ""
        }))
        .sort((a, b) => {
          const posA = ordem.indexOf(a.nome);
          const posB = ordem.indexOf(b.nome);
          return (posA === -1 ? 999 : posA) - (posB === -1 ? 999 : posB) || a.indice - b.indice;
        });
      posicoes.forEach((posicao, indice) => {
        novaOrdem[posicao] = ordenados[indice].item;
      });
    });

    const mudou = novaOrdem.some((item, indice) => item !== itens[indice]);
    if (mudou) {
      const fragmento = document.createDocumentFragment();
      novaOrdem.forEach(item => fragmento.appendChild(item));
      lista.appendChild(fragmento);
    }
  }

function ajustarEspacamentoProdutos() {
  const lista = document.querySelector(".container-new-duplicado .produtos-list");
  if (!lista) return;
console.log("Categoria é Sofá?", isSofa());
  ordenarProdutos(lista);

  if (isSofa()) {
    // SOFÁ: 1 por linha
    lista.style.setProperty("display", "grid", "important");
    lista.style.setProperty("grid-template-columns", "1fr", "important");
    lista.style.setProperty("width", "100%", "important");
    lista.style.setProperty("justify-items", "center", "important");
    lista.style.setProperty("gap", "40px", "important");

    lista.querySelectorAll(".produto-trigger").forEach(function(trigger) {
      trigger.style.setProperty("width", "100%", "important");
      trigger.style.setProperty("max-width", "1800px", "important");

      const img = trigger.querySelector(".image-19-copy, .produto-img1");
      if (img) {
        img.style.setProperty("height", "620px", "important");
        img.style.setProperty("min-height", "620px", "important");
        img.style.setProperty("max-height", "620px", "important");
        img.style.setProperty("object-fit", "cover", "important");
        img.style.setProperty("width", "100%", "important");
        img.style.setProperty("max-width", "1800px", "important");
      }
    });
         lista.querySelectorAll(".produto-trigger").forEach(function(trigger) {
    // Esconde qualquer imagem que não seja a principal
    const todasImagens = trigger.querySelectorAll("img");
    todasImagens.forEach(function(img) {
      if (!img.classList.contains("image-19-copy") && !img.classList.contains("produto-img1")) {
        img.style.setProperty("display", "none", "important");
        img.style.setProperty("visibility", "hidden", "important");
        img.style.setProperty("width", "0", "important");
        img.style.setProperty("height", "0", "important");
        img.style.setProperty("position", "absolute", "important");
        img.style.setProperty("opacity", "0", "important");
      }
    });

    // Força a principal
    const principal = trigger.querySelector(".image-19-copy, .produto-img1");
    if (principal) {
      principal.style.setProperty("display", "block", "important");
      principal.style.setProperty("width", "100%", "important");
      principal.style.setProperty("height", "300px", "important");
      principal.style.setProperty("object-fit", "contain", "important");
      principal.style.setProperty("border-radius", "18px", "important");
      principal.style.setProperty("clip-path", "inset(0 round 18px)", "important");
      principal.style.setProperty("opacity", "1", "important");
      principal.style.setProperty("position", "relative", "important");
    }
  });
 } else {
  // TODAS AS OUTRAS: 3 por linha
  lista.style.setProperty("display", "grid", "important");
  lista.style.setProperty("grid-template-columns", "repeat(3, minmax(240px, 1fr))", "important");
  lista.style.setProperty("width", "100%", "important");
  lista.style.setProperty("max-width", "1100px", "important");
  lista.style.setProperty("margin", "0 auto", "important");
  lista.style.setProperty("justify-content", "center", "important");
  lista.style.setProperty("gap", "16px", "important");

  lista.querySelectorAll(".produto-trigger").forEach(function(trigger) {
    trigger.style.setProperty("width", "100%", "important");
    trigger.style.setProperty("max-width", "280px", "important");

    const img = trigger.querySelector(".image-19-copy");
    if (img) {
      img.style.removeProperty("height");
      img.style.removeProperty("min-height");
      img.style.removeProperty("max-height");
      img.style.removeProperty("max-width");
    }
  });
      lista.querySelectorAll(".produto-trigger").forEach(function(trigger) {
  const todasImagens = trigger.querySelectorAll("img");
  todasImagens.forEach(function(img) {
    // Esconde tudo que NÃO for a imagem principal do card
    if (!img.classList.contains("image-19-copy")) {
      img.style.setProperty("display", "none", "important");
      img.style.setProperty("visibility", "hidden", "important");
      img.style.setProperty("width", "0", "important");
      img.style.setProperty("height", "0", "important");
      img.style.setProperty("position", "absolute", "important");
      img.style.setProperty("opacity", "0", "important");
    }
  });

  // Força só a principal
  const principal = trigger.querySelector(".image-19-copy");
  if (principal) {
    principal.style.setProperty("display", "block", "important");
    principal.style.setProperty("width", "100%", "important");
    principal.style.setProperty("height", "300px", "important");
    principal.style.setProperty("object-fit", "contain", "important");
    principal.style.setProperty("border-radius", "18px", "important");
    principal.style.setProperty("clip-path", "inset(0 round 18px)", "important");
    principal.style.setProperty("opacity", "1", "important");
    principal.style.setProperty("position", "relative", "important");
  }
});
}
}
  ajustarEspacamentoProdutos();

document.addEventListener("change", function(e) {
  if (e.target.id === "category-filter") {
    setTimeout(ajustarEspacamentoProdutos, 150);
    setTimeout(ajustarEspacamentoProdutos, 400);
  }
});

document.addEventListener("click", function(e) {
  if (e.target.closest(".home-produtos-container .w-dyn-item")) {
    setTimeout(ajustarEspacamentoProdutos, 200);
  }
}, true);

window.addEventListener("resize", ajustarEspacamentoProdutos);

const observador = new MutationObserver(function() {
  setTimeout(ajustarEspacamentoProdutos, 50);
});
observador.observe(document.body, { childList: true, subtree: true });
});
}

// ===== SCRIPT ORIGINAL 8 =====
{
document.addEventListener("DOMContentLoaded", function () {
  function esconderImagensExtras() {
    document.querySelectorAll(".produto-trigger").forEach(function(trigger) {
      // Esconde img2, img3 e img4 nos cards
      const extras = trigger.querySelectorAll(".produto-img2, .produto-img3, .produto-img4");
      extras.forEach(function(img) {
        img.style.setProperty("display", "none", "important");
        img.style.setProperty("visibility", "hidden", "important");
        img.style.setProperty("width", "0", "important");
        img.style.setProperty("height", "0", "important");
        img.style.setProperty("position", "absolute", "important");
      });

      // Garante que só a principal apareça
      const principal = trigger.querySelector(".image-19-copy, .produto-img1");
      if (principal) {
        principal.style.setProperty("display", "block", "important");
        principal.style.setProperty("width", "100%", "important");
        principal.style.setProperty("height", "300px", "important");
        principal.style.setProperty("object-fit", "contain", "important");
        principal.style.setProperty("border-radius", "18px", "important");
      }
    });
  }

  esconderImagensExtras();

  // Roda de novo se o filtro mudar
  document.addEventListener("change", function(e) {
    if (e.target.id === "category-filter") {
      setTimeout(esconderImagensExtras, 200);
    }
  });

  // Observa mudanças no DOM
  const observer = new MutationObserver(esconderImagensExtras);
  observer.observe(document.body, { childList: true, subtree: true });
});
}

// ===== SCRIPT ORIGINAL 9 =====
{
function esconderImagensExtras() {
  document.querySelectorAll(".produto-trigger").forEach(function(trigger) {
    const todasImagens = trigger.querySelectorAll("img");
    todasImagens.forEach(function(img) {
      if (!img.classList.contains("image-19-copy")) {
        img.style.setProperty("display", "none", "important");
        img.style.setProperty("visibility", "hidden", "important");
        img.style.setProperty("width", "0", "important");
        img.style.setProperty("height", "0", "important");
        img.style.setProperty("position", "absolute", "important");
        img.style.setProperty("opacity", "0", "important");
      }
    });

    const principal = trigger.querySelector(".image-19-copy");
    if (principal) {
      principal.style.setProperty("display", "block", "important");
      principal.style.setProperty("width", "100%", "important");
      principal.style.setProperty("height", "300px", "important");
      principal.style.setProperty("object-fit", "contain", "important");
      principal.style.setProperty("border-radius", "18px", "important");
      principal.style.setProperty("clip-path", "inset(0 round 18px)", "important");
      principal.style.setProperty("opacity", "1", "important");
      principal.style.setProperty("position", "relative", "important");
    }
  });
}

// Roda várias vezes para vencer os outros scripts
document.addEventListener("DOMContentLoaded", function() {
  esconderImagensExtras();
  setTimeout(esconderImagensExtras, 300);
  setTimeout(esconderImagensExtras, 800);
  setTimeout(esconderImagensExtras, 1500);
});

// Roda também quando mudar de categoria
document.addEventListener("change", function(e) {
  if (e.target.id === "category-filter") {
    setTimeout(esconderImagensExtras, 200);
    setTimeout(esconderImagensExtras, 600);
  }
});

// Observa o DOM para reaplicar se algo mudar
const observer = new MutationObserver(function() {
  setTimeout(esconderImagensExtras, 100);
});
observer.observe(document.body, { childList: true, subtree: true });
}

