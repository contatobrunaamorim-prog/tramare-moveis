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
  function ocultarCapasCategorias() {
  const categoriaSelecionada = textoSelecionado();

  document.querySelectorAll(".categoria-capa-nome").forEach(function(nomeEl) {
    const nome = normalizar(nomeEl.textContent);

    if (["ombrelones", "poltronas"].includes(nome)) {
      const card = nomeEl.closest(".w-dyn-item");

      if (card) {
        card.style.setProperty(
          "display",
          categoriaSelecionada === nome ? "none" : "",
          "important"
        );
      }
    }
  });
}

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

    const produtosList = produtosContainer.querySelector(".produtos-list");

    const itens = produtosList
      ? Array.from(produtosList.querySelectorAll(".w-dyn-item"))
      : [];

    ocultarCapasCategorias();

    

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
  // AJUSTE DAS SETAS EM TELA DIVIDIDA
function ajustarSetasModal() {
  if (!imageWrapper) return;

  const telaDividida = window.innerWidth <= 1100;

  if (telaDividida) {
    imageWrapper.appendChild(prevBtn);
    imageWrapper.appendChild(nextBtn);

    [prevBtn, nextBtn].forEach(btn => {
      btn.style.setProperty("top", "auto", "important");
      btn.style.setProperty("bottom", "-45px", "important");
      btn.style.setProperty("transform", "none", "important");
    });

    prevBtn.style.setProperty("left", "calc(50% - 40px)", "important");
    prevBtn.style.setProperty("right", "auto", "important");

    nextBtn.style.setProperty("left", "calc(50% + 10px)", "important");
    nextBtn.style.setProperty("right", "auto", "important");

  } else {
    prevBtn.style.setProperty("left", "70px", "important");
    prevBtn.style.setProperty("right", "auto", "important");
    prevBtn.style.setProperty("top", "50%", "important");
    prevBtn.style.setProperty("bottom", "auto", "important");
    prevBtn.style.setProperty("transform", "translateY(-50%)", "important");

    nextBtn.style.setProperty("right", "12px", "important");
    nextBtn.style.setProperty("left", "auto", "important");
    nextBtn.style.setProperty("top", "50%", "important");
    nextBtn.style.setProperty("bottom", "auto", "important");
    nextBtn.style.setProperty("transform", "translateY(-50%)", "important");
  }
}

window.addEventListener("resize", ajustarSetasModal);
ajustarSetasModal();
  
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
    const img4 = trigger.querySelector(".copy-produto-img4");
    const img5 = trigger.querySelector(".copy-produto-img5");
    const img6 = trigger.querySelector(".copy-produto-img6");
    const img7 = trigger.querySelector(".copy-produto-img7");
    const img8 = trigger.querySelector(".copy-produto-img8");
    const img9 = trigger.querySelector(".copy-produto-img9");

    const nome = trigger.querySelector(".produto-nome-hidden");
    const descricao = trigger.querySelector(".produto-descricao-hidden");

   [img1, img2, img3, img4, img5, img6, img7, img8, img9].forEach(function(img) {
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
  modalDescription.style.setProperty("font-family", '"Instrument Sans", sans-serif', "important");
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
    
    const isOmbrelones = normalizarCategoria(
  categoriaEl ? categoriaEl.textContent : ""
) === "ombrelones";
    
    const isMesas = normalizarCategoria(
  categoriaEl ? categoriaEl.textContent : ""
) === "mesas";

    const isPoltronas = normalizarCategoria(
  categoriaEl ? categoriaEl.textContent : ""
) === "poltronas";

    const isSofas = normalizarCategoria(
  categoriaEl ? categoriaEl.textContent : ""
) === "sofas";

    const cidadesBalancos = [
      {
        nome: "Umuarama/PR",
        link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3-aac5-4917923cce24/1c41dda7-2365-478f-9f82-4f9415aa3542"
      },
      {
        nome: "Cascavel/PR",
        link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/5355f70a-ca76-4791-9429-a140fed57f99"
      },
      {
        nome: "Francisco Beltrão/PR",
        link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44ef-a7d0-6df8bb2da38c/2ee849ea-b05a-4e1c-879f-0c78c1d26bcd"
      },
      {
        nome: "Foz do Iguaçu/PR",
        link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70-a282-47be973b5641/b1189000-d587-4fb1-8af8-5463cdc3ea87"
      },
      {
        nome: "Maringá/PR",
        link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/b5a5637f-0e92-477b-a759-ec1701480049"
      },
      {
        nome: "Chapecó/SC",
        link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/a405815f-5265-4db3-8cbc-ced165b93b5d"
      },
      {
        nome: "Campo Grande/MS",
        link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972e-bcad8cea60ad/f934b53c-6fdb-4c86-9ea1-457c9b8abbb6"
      },
      {
        nome: "Dourados/MS",
        link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/f39bb82d-454c-4635-8233-a13ffc788f1b"
      }
    ];

    const cidadesBanquetas = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/c56acdca-e18e-4372-a8af-c2fb91b9ba44"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31b228-20fe1edcf525/29a88eca-f5fb-45d7-946f-17f54fa39c0a"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/013925f6-a79d-4d54-a95b-3c8dab5deb16"
  },
  {
    nome: "Foz do Iguaçu/PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70a282-47be973b5641/4acf508a-3a16-444a-8d9b-8397644e4183"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/4d7f86dc-c8cb-46d4-92a9-e7b2774f0e3e"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25b74c3b7da880/8efbb347-000a-420b-9f51-3accdabbf3cd"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/d971180f-3c97-46d6-84c7-2f241da68bac"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174b00f-11d8c2e75ca5/3c36548d-d5fa-412c-8729-14679a88827f"
  }
];

    const cidadesCadeiras = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3-aac5-4917923cce24/d2d37b6f-f06b-4a64-bd0c-c3198e322dfb"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/88f5cfab-3d2a-4803-a7b8-bd7ecd60585b"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44ef-a7d0-6df8bb2da38c/61e12433-eab8-4c6f-96a8-5deef5f8d066"
  },
  {
    nome: "Foz do Iguaçu-PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70-a282-47be973b5641/0a886911-3e62-4409-88b1-22c53154cabf"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/169519a5-1d45-4575-91bf-087974513de4"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/ba57b9e3-1b41-4705-941a-d3beeacabd03"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/15f63837-f7fe-4910-8e02-0d9743af8b70"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/284a16e9-7df5-4cf0-a290-46500f199666"
  }
];

    const cidadesChaises = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/a4c0ceaf-065f-4d6b-bb58-bfdbd4b29d71"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31b228-20fe1edcf525/14ddb9d8-9f06-4790-a1b6-e12414933335"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/7bb8b366-92a5-4fa0-a4c6-2a98cb47f5c0"
  },
  {
    nome: "Foz do Iguaçu/PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70a282-47be973b5641/27e2477c-ba52-4819-8769-f15d89a2c579"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/d4515c9b-bbc2-4b4d-bc31-5a6d10e76c38"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25b74c3b7da880/4bc3f567-2d67-47f8-93eb-f0330d803c38"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/b53abb99-0a39-4904-8c58-3340d5f5172a"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/ed4f46bf-d694-4ccf-a7a7-4f02067ac99a"
  }
];

    const cidadesEspreguicadeiras = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/6f4f4c11-7b19-4515-8ccf-25cb237d7d66"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/ee3d2715-5666-48dd-a5d9-cb40bd8db594"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/96857e94-ba69-4488-ab59-2ec4860e52a4"
  },
  {
    nome: "Foz do Iguaçu/PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70a282-47be973b5641/78fd6e2d-382d-4ba0-a1b3-e8e6eaeccae5"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/91bee0be-2a23-4098-a081-dd0ccdb149f0"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/ede8dd6f-232f-4cec-9316-53c5cb5b0eb6"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/73e91e74-bbdc-4e9c-a377-68e665ac85d0"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174b00f-11d8c2e75ca5/0d19a710-c1a5-4931-b33a-3b64ec2cc1b4"
  }
];

    const cidadesMesas = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/bef8d762-7356-45f8-bf62-9867e7fb1a9d"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/c71a363b-1655-4064-b126-54511164755b"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44ef-a7d0-6df8bb2da38c/6528ebae-1307-4118-a1ea-adf97c1211ed"
  },
  {
    nome: "Foz do Iguaçu/PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70a282-47be973b5641/31c15654-85df-4b40-9981-a551c894daee"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/72ae0666-f77e-4dfd-9012-a1dd6594043e"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25b74c3b7da880/7a613814-c7df-4935-8acf-3523bd122294"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/db3f23dc-1b01-4d06-acaa-96ae2f938344"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/b2ae482d-4230-4230-a241-89d915b44c6b"
  }
];

    const cidadesPoltronas = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/22ae8058-2de2-40c8-a528-bfcabf3375dd"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/cf22f27e-e4c8-49b2-8a11-03fbbf3c5195"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/a321e359-946b-4540-a51b-1ec0373e0476"
  },
  {
    nome: "Foz do Iguaçu/PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70-a282-47be973b5641/a967da1f-618b-4c74-8eab-a52b14ac553e"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/ccd31fb7-0a5d-4074-8edc-2fd70b6ade61"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25b74c3b7da880/1c2f2d2d-4ac9-4b96-80b3-a0f51b07bc1f"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/b51c6de5-82f6-4ecc-8c0b-49ca6154ead5"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174b00f-11d8c2e75ca5/09ac1a05-1d7f-40ff-a2d3-0313282620bc"
  }
];

    const cidadesSofas = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/b2708f19-7634-434b-84de-75b8b690b6c5"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31-b228-20fe1edcf525/de9334ba-f41e-4687-b911-95ee4cea7ebf"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/26c2bff1-5b80-4b4a-adc5-cd26862cd023"
  },
  {
    nome: "Foz do Iguaçu/PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70-a282-47be973b5641/6390a214-7b4e-4cfb-b37d-1f898ba76485"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/7b6f0089-9b38-47b2-994a-ba5ba7e090a6"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/f7f28f1b-3c35-44bc-8eca-dcf0e425cbd7"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/9bd17a98-4c1d-4210-99c7-82c677d2457d"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174-b00f-11d8c2e75ca5/d823b91d-5952-40aa-804c-b888f1f169a5"
  }
];

    const cidadesOmbrelones = [
  {
    nome: "Umuarama/PR",
    link: "https://tintim.link/whatsapp/d85c80ff-7a9b-44c3aac5-4917923cce24/524efaf0-4060-4336-84fb-0277676c8991"
  },
  {
    nome: "Cascavel/PR",
    link: "https://tintim.link/whatsapp/92559ef8-5bc0-4c31b228-20fe1edcf525/0192bac9-b107-431e-92f3-bd4d084f5453"
  },
  {
    nome: "Francisco Beltrão/PR",
    link: "https://tintim.link/whatsapp/5f5e30e6-cbce-44efa7d0-6df8bb2da38c/3ef5378d-3435-4e33-a583-2b207e435c8f"
  },
  {
    nome: "Foz do Iguaçu/PR",
    link: "https://tintim.link/whatsapp/f087f17d-95a9-4f70-a282-47be973b5641/ed543a97-7651-491d-8cd4-f6c2a73849d1"
  },
  {
    nome: "Maringá/PR",
    link: "https://tintim.link/whatsapp/816cf797-95e3-4da2-adbd-0e2798af1c0d/6744cf45-2747-4380-952c-070423ec1381"
  },
  {
    nome: "Chapecó/SC",
    link: "https://tintim.link/whatsapp/3dc8679a-4f0d-43b7-9a25-b74c3b7da880/a6eb3978-10e0-4dff-ae16-5bf5e4f3d1fe"
  },
  {
    nome: "Campo Grande/MS",
    link: "https://tintim.link/whatsapp/ca9f86d7-0036-45cf-972ebcad8cea60ad/78d39465-0ae2-4bfb-abc4-2d1529c6d013"
  },
  {
    nome: "Dourados/MS",
    link: "https://tintim.link/whatsapp/d7f86b64-51ea-4174b00f-11d8c2e75ca5/bae8a5bb-ee1f-4399-bc2f-bd0016b9ed97"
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

if (isBalancos || isBanquetas || isCadeiras || isChaises || isEspreguicadeiras || isMesas || isPoltronas || isSofas || isOmbrelones) {
  const componente = document.createElement("div");
componente.className = "whatsapp-lojas-componente";
componente.style.setProperty("position", "relative", "important");
componente.style.setProperty("width", "fit-content", "important");
componente.style.setProperty("max-width", "100%", "important");
componente.style.setProperty("margin", "0", "important");
componente.style.setProperty("align-self", "flex-start", "important");
  
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "whatsapp-lojas-botao whatsapp-modal-botao";
  botao.style.setProperty("width", "100%", "important");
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
  menu.style.setProperty("width", "100%", "important");
  menu.style.setProperty("min-width", "100%", "important");
  menu.style.setProperty("max-width", "100%", "important");
  menu.style.setProperty("box-sizing", "border-box", "important");
  menu.style.setProperty("top", "42px", "important");
  menu.style.setProperty("position", "absolute", "important");
  menu.style.setProperty("left", "0", "important");
  menu.style.setProperty("right", "auto", "important");

 const cidadesAtuais = isOmbrelones
  ? cidadesOmbrelones
  : isSofas
    ? cidadesSofas
    : isPoltronas
      ? cidadesPoltronas
      : isMesas
        ? cidadesMesas
        : isEspreguicadeiras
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

  if (aberto) {
  requestAnimationFrame(() => {
    const alturaMenu = menu.scrollHeight;

    componente.style.setProperty(
      "transform",
      `translateY(-${alturaMenu}px)`,
      "important"
    );

    menu.style.setProperty("top", "42px", "important");
    menu.style.setProperty("bottom", "auto", "important");
    menu.style.setProperty("left", "0", "important");
    menu.style.setProperty("right", "auto", "important");
  });
} else {
  componente.style.removeProperty("transform");
}
});

menu.addEventListener("click", function(e) {
  e.stopPropagation();
});

document.addEventListener("click", function(e) {
  if (!componente.contains(e.target)) {
    componente.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    componente.style.removeProperty("transform");
  }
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

    if (isBalancos || isBanquetas || isCadeiras || isChaises || isEspreguicadeiras || isOmbrelones) {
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
    ],
    "Chaises": [
      "CHAISE VIVARE",
      "CHAISE ARACAJU",
      "CHAISE FORTALEZA",
      "CHAISE LIVE",
      "CHAISE STILO"
    ],
    "Espreguiçadeiras": [
      "ESPREGUIÇADEIRA ILHA BELA",
      "ESPREGUIÇADEIRA SOLAR",
      "ESPREGUIÇADEIRA IBIZA",
      "ESPREGUIÇADEIRA VERANEIO"
    ],
    "Mesas": [
      "MESA DILLUS",
      "MESA DUNA",
      "MESA JOY",
      "MESA TULUM",
      "MESA GARDENA",
      "MESA GARDENA",
      "MESA GUARAPÓ",
      "MESA TREVISO",
      "MESA PRISMA",
      "MESA VIVARE",
      "MESA SOLENE"
    ],
    "Poltronas": [
      "POLTRONA AURORA",
      "POLTRONA CAPRI",
      "POLTRONA COALA",
      "POLTRONA ACAPULCO",
      "POLTRONA ANGRA",
      "POLTRONA POENTE"
    ],
    "Ombrelones": [
      "OMBRELONE PREMIUM CENTRAL",
      "OMBRELONE SMART",
      "OMBRELONE SLIM",
      "OMBRELONE PREMIUM",
      "OMBRELONE MOR",
      "GUARDA-SOL MOR CENTRAL",
      "OMBRELONE BÚZIOS"
    ],
    "Sofás": [
      "SOFÁ LAGUNA",
      "SOFÁ SANTORINI",
      "SOFÁ NATURE",
      "SOFÁ LIVE",
      "SOFÁ MARÉ",
      "SOFÁ RIVIERA",
      "SOFÁ VIVARE",
      "SOFÁ WOOD GARDEN",
      "SOFÁ SOLARES",
      "SOFÁ KODUS",
      "SOFÁ MAUI",
      "SOFÁ MAIORCA",
      "SOFÁ MÔNACO",
      "SOFÁ SUNSET",
      "SOFÁ KAUAI",
      "SOFÁ SERRANO",
      "SOFÁ ATLÂNTICO"
    ]
  };

  function normalizar(texto) {
    return (texto || "")
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");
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
      const produtos = itens.filter(item => {
        const categoriaItem = item.querySelector(".produto-categoria-dado")?.textContent || "";
        return normalizar(categoriaItem) === normalizar(categoria);
      });

      if (produtos.length === 0) return;

      const posicoes = itens
        .map((item, indice) => {
          const categoriaItem = item.querySelector(".produto-categoria-dado")?.textContent || "";
          return normalizar(categoriaItem) === normalizar(categoria) ? indice : -1;
        })
        .filter(indice => indice !== -1);

      const ordemNormalizada = ordem.map(nome => normalizar(nome));

      const ordenados = produtos
        .map((item, indice) => ({
          item,
          indice,
          nome: normalizar(item.querySelector(".produto-nome-hidden")?.textContent || "")
        }))
        .sort((a, b) => {
          const posA = ordemNormalizada.indexOf(a.nome);
          const posB = ordemNormalizada.indexOf(b.nome);
          return (posA === -1 ? 999 : posA) - (posB === -1 ? 999 : posB) || a.indice - b.indice;
        });

      posicoes.forEach((posicao, indice) => {
        if (ordenados[indice]) {
          novaOrdem[posicao] = ordenados[indice].item;
        }
      });
    });

    lista.replaceChildren(...novaOrdem);
  }

  function ajustarEspacamentoProdutos() {
    const lista = document.querySelector(".container-new-duplicado .produtos-list");
    if (!lista) return;

    ordenarProdutos(lista);

    if (isSofa()) {
      lista.style.setProperty("display", "grid", "important");
      lista.style.setProperty("grid-template-columns", "1fr", "important");
      lista.style.setProperty("grid-auto-flow", "row", "important");
      lista.style.setProperty("grid-auto-rows", "auto", "important");
      lista.style.setProperty("align-items", "start", "important");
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
    } else {
      const isMobile = window.innerWidth <= 768;
      // LIMPA SOMENTE OS ESTILOS RESIDUAIS DE SOFÁS
lista.style.removeProperty("justify-items");

lista.querySelectorAll(".produto-trigger").forEach(function(trigger) {
  trigger.querySelectorAll("img").forEach(function(img) {
    [
      "display",
      "visibility",
      "opacity",
      "width",
      "height",
      "min-height",
      "max-height",
      "object-fit",
      "object-position",
      "border-radius",
      "position",
      "margin"
    ].forEach(function(propriedade) {
      img.style.removeProperty(propriedade);
    });
  });
});

      lista.style.setProperty("display", "grid", "important");
      lista.style.setProperty(
        "grid-template-columns",
        isMobile ? "minmax(0, 1fr)" : "repeat(3, minmax(0, 1fr))",
        "important"
      );
      lista.style.setProperty("width", "100%", "important");
      lista.style.setProperty("max-width", isMobile ? "100%" : "1100px", "important");
      lista.style.setProperty("margin", "0 auto", "important");
      lista.style.setProperty("justify-content", "center", "important");
      lista.style.setProperty("gap", isMobile ? "24px" : "16px", "important");

      lista.querySelectorAll(".produto-trigger").forEach(function(trigger) {
        trigger.style.setProperty("width", "100%", "important");
        trigger.style.setProperty("max-width", isMobile ? "100%" : "280px", "important");
        trigger.style.setProperty("min-width", "0", "important");

        const principal = trigger.querySelector(".image-19-copy, .produto-img1");
        if (principal) {
          principal.style.setProperty("display", "block", "important");
          principal.style.setProperty("visibility", "visible", "important");
          principal.style.setProperty("opacity", "1", "important");
          principal.style.setProperty("width", "100%", "important");
          principal.style.setProperty("height", "300px", "important");
          principal.style.setProperty("min-width", "0", "important");
          principal.style.setProperty("object-fit", isMobile ? "cover" : "contain", "important");
          principal.style.setProperty("position", "relative", "important");

if (isMobile) {
  principal.style.setProperty("border-radius", "20px", "important");
  principal.style.setProperty("clip-path", "inset(0 round 20px)", "important");
} else {
  principal.style.setProperty("border-radius", "18px", "important");
  principal.style.setProperty("clip-path", "inset(0 round 18px)", "important");
}
}
        trigger.querySelectorAll("img").forEach(function(other) {
          if (other !== principal) {
            other.style.setProperty("display", "none", "important");
            other.style.setProperty("visibility", "hidden", "important");
            other.style.setProperty("width", "0", "important");
            other.style.setProperty("height", "0", "important");
            other.style.setProperty("position", "absolute", "important");
            other.style.setProperty("opacity", "0", "important");
          }
        });

        if (isMobile) {
          const info = trigger.querySelector(".produto-card-info");
          if (info) {
            info.style.setProperty("border-radius", "0 0 20px 20px", "important");
            info.style.setProperty("overflow", "hidden", "important");
          }
          trigger.style.setProperty("border-radius", "20px", "important");
          trigger.style.setProperty("overflow", "hidden", "important");
        }
      });
    }
  }

  let ajusteAgendado = false;

  function agendarAjusteProdutos() {
    if (ajusteAgendado) return;
    ajusteAgendado = true;
    requestAnimationFrame(function() {
      ajusteAgendado = false;
      ajustarEspacamentoProdutos();
    });
  }

  ajustarEspacamentoProdutos();

  document.addEventListener("change", function(e) {
    if (e.target.id === "category-filter") {
      agendarAjusteProdutos();
    }
  });

  document.addEventListener("click", function(e) {
    if (e.target.closest(".home-produtos-container .w-dyn-item")) {
      agendarAjusteProdutos();
    }
  }, true);

  window.addEventListener("resize", agendarAjusteProdutos);
});
}

// Ajusta somente o Ç no título do modal do produto
document.addEventListener("DOMContentLoaded", function () {
  const tituloModal = document.querySelector(".modal-title");

  if (!tituloModal) return;

  function ajustarCedilha() {
    if (!tituloModal.textContent.includes("Ç")) return;
    if (tituloModal.querySelector(".letra-especial-balanco")) return;

    tituloModal.innerHTML = tituloModal.innerHTML.replace(
      /Ç/g,
      '<span class="letra-especial-balanco">Ç</span>'
    );
  }

  const observer = new MutationObserver(ajustarCedilha);

  observer.observe(tituloModal, {
    childList: true,
    subtree: true,
    characterData: true
  });

  ajustarCedilha();
});
