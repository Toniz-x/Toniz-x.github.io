document.querySelectorAll(".carousel").forEach(section => {
	const carouselWrapper = section.querySelector(".carouselWrapper");
	const carouselTrack = section.querySelector(".carouselTrack");
	const carouselDots = section.querySelector(".carouselDots");

	if(carouselTrack.children.length > 1){
		for (let i = 0; i < carouselTrack.children.length; i++) {
			const dot = document.createElement("button");
			dot.className = "dot";
			dot.addEventListener("click", () => {
				carouselWrapper.scrollTo({
					left: i * carouselWrapper.clientWidth,
					behavior: "smooth"
				});
			});
			carouselDots.appendChild(dot);
		}
	}
	updateButtons();

	// Fonction pour mettre à jour les boutons du carrousel en fonction du nombre d'images
	function updateButtons() {
		const index = Math.round(
			carouselWrapper.scrollLeft / carouselWrapper.clientWidth
		);
		
		carouselDots.querySelectorAll(".dot").forEach((dot, i) => {
			dot.classList.toggle("active", i === index);
		});
	}

	// On met à jour les boutons dès qu'il y a un scroll
	carouselWrapper.addEventListener("scroll", updateButtons);
});