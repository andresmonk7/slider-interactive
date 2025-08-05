function upDate(previewPic) {
    console.log("Alt:", previewPic.alt);
    console.log("Src:", previewPic.src);
  
    const imageDiv = document.getElementById("image");
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
  }
  
  function unDo() {
    const imageDiv = document.getElementById("image");
    imageDiv.innerHTML = "Pase el ratón por encima de una imagen para mostrarla aquí";
    imageDiv.style.backgroundImage = "";
  }
  
document.addEventListener('DOMContentLoaded', function() {
  // Elementos del DOM
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.control.prev');
  const nextBtn = document.querySelector('.control.next');
  let currentSlide = 0;
  let slideInterval;
  const slideDuration = 8000; // 8 segundos por slide

  // Inicializar el slider
  function initSlider() {
    // Mostrar el primer slide
    showSlide(0);
    
    // Iniciar autoplay
    startAutoPlay();
    
    // Agregar eventos
    addEventListeners();
  }

  // Mostrar un slide específico
  function showSlide(index) {
    // Ocultar todos los slides
    slides.forEach(slide => {
      slide.classList.remove('active');
      slide.style.opacity = 0;
      slide.style.visibility = 'hidden';
    });
    
    // Actualizar el slide actual
    currentSlide = (index + slides.length) % slides.length;
    
    // Mostrar el slide actual
    const currentSlideElement = slides[currentSlide];
    currentSlideElement.classList.add('active');
    currentSlideElement.style.visibility = 'visible';
    
    // Animar la entrada del slide
    setTimeout(() => {
      currentSlideElement.style.opacity = 1;
      // Animar el contenido del slide
      const textContent = currentSlideElement.querySelector('.text-content');
      if (textContent) {
        textContent.style.transform = 'translateY(0)';
        textContent.style.opacity = '1';
      }
    }, 50);
    
    // Actualizar los puntos de navegación
    updateDots();
    
    // Reiniciar el autoplay
    resetAutoPlay();
  }

  // Siguiente slide
  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  // Slide anterior
  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Actualizar los puntos de navegación
  function updateDots() {
    dots.forEach((dot, index) => {
      if (index === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  // Iniciar autoplay
  function startAutoPlay() {
    slideInterval = setInterval(nextSlide, slideDuration);
  }

  // Detener autoplay
  function stopAutoPlay() {
    clearInterval(slideInterval);
  }

  // Reiniciar autoplay
  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  // Agregar eventos
  function addEventListeners() {
    // Botones de navegación
    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopAutoPlay();
    });
    
    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopAutoPlay();
    });
    
    // Puntos de navegación
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        stopAutoPlay();
      });
    });
    
    // Pausar autoplay al hacer hover
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.addEventListener('mouseenter', stopAutoPlay);
    sliderContainer.addEventListener('mouseleave', startAutoPlay);
    
    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
        stopAutoPlay();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
        stopAutoPlay();
      }
    });
    
    // Soporte para pantallas táctiles
    let touchStartX = 0;
    let touchEndX = 0;
    
    sliderContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoPlay();
    }, false);
    
    sliderContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoPlay();
    }, false);
    
    function handleSwipe() {
      const swipeThreshold = 50; // Mínimo de píxeles para considerar un deslizamiento
      
      if (touchEndX < touchStartX - swipeThreshold) {
        // Deslizamiento hacia la izquierda (siguiente slide)
        nextSlide();
      }
      
      if (touchEndX > touchStartX + swipeThreshold) {
        // Deslizamiento hacia la derecha (slide anterior)
        prevSlide();
      }
    }
  }

  // Inicializar el slider cuando el DOM esté listo
  initSlider();

  // Efecto de movimiento 3D en los zapatos
  const shoe3d = document.querySelector('.shoe-3d');
  
  if (shoe3d) {
    shoe3d.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = shoe3d.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      
      const rotateY = x * 20; // Rotación en el eje Y
      const rotateX = -y * 15; // Rotación en el eje X
      
      const shoe = shoe3d.querySelector('.floating-shoe');
      if (shoe) {
        shoe.style.transform = `rotateY(${15 + rotateY}deg) rotateX(${10 + rotateX}deg) translateZ(30px)`;
      }
    });
    
    // Restaurar la posición original al salir
    shoe3d.addEventListener('mouseleave', () => {
      const shoe = shoe3d.querySelector('.floating-shoe');
      if (shoe) {
        shoe.style.transform = 'rotateY(15deg) rotateX(10deg) translateZ(0)';
      }
    });
  }
});