

window.addEventListener('DOMContentLoaded', () => {
new Vue({
	el: '#app',
	watch:{},
	//====================================================================
	data: {
		selectedSymbolChar: '', 	//remove pile seleciton
		keyPressTimeout: 500, //handeling multikey instructions
		lstCtrlKeyPress: Date.now(), lstShiftKeyPress: Date.now(), 
		correct: 0, currCard: 0, revealCard: false,		   //flash-card status varibles
		selectedType: "UNI", type: ["UNI", "BI", "TRI"], //quick deck selection
		
		//sym, word, y/n, type
		symbolsOn:[
			["𓄿","ꜣ", 0, "UNI"],
			["𓇋","i", 0, "UNI"],
			["𓇌 𓏭","y", 0, "UNI"],
			["𓂝","ꜥ", 0, "UNI"],
			["𓅱 𓏲","w", 0, "UNI"],
			["𓃀","b", 0, "UNI"],
			["𓊪","p", 0, "UNI"],
			["𓆑","f", 0, "UNI"],
			["𓅓 𓐝","m", 0, "UNI"],
			["𓈖 𓋔","n", 0, "UNI"],
			["𓂋","r", 0, "UNI"],
			["𓉔","h", 0, "UNI"],
			["𓎛","ḥ", 0, "UNI"],
			["𓐍","ḫ", 0, "UNI"],
			["𓄡","ẖ", 0, "UNI"],
			["𓊃 𓋴","s", 0, "UNI"],
			["𓈙","š", 0, "UNI"],
			["𓈎","ḳ", 0, "UNI"],
			["𓎡","k", 0, "UNI"],
			["𓎼 𓎤","g", 0, "UNI"],
			["𓏏","t", 0, "UNI"],
			["𓍿","ṯ", 0, "UNI"],
			["𓂧","d", 0, "UNI"],
			["𓆓","ḏ", 0, "UNI"],
			["𓄫","ꜣw", 0, "BI"],
			["𓍋","ꜣb, mr", 0, "BI"],
			["𓅜 𓇇","ꜣḫ", 0, "BI"],
			["𓃛","iw", 0, "BI"],
			["𓏌","in, nw", 0, "BI"],
			["𓁹","ir", 0, "BI"],
			["𓇩","is", 0, "BI"],
			["𓉻","ꜥꜣ", 0, "BI"],
			["𓅧","ꜥḳ", 0, "BI"],
			["𓎙","ꜥḏ", 0, "BI"],
			["𓍯","wꜣ", 0, "BI"],
			["𓌡","wꜥ", 0, "BI"],
			["𓄋","wp", 0, "BI"],
			["𓃹","wn", 0, "BI"],
			["𓅨","wr", 0, "BI"],
			["𓎗","wḏ", 0, "BI"],
			["𓅡","bꜣ", 0, "BI"],
			["𓄑","ḥw, bḥ", 0, "BI"],
			["𓅮 𓅯","pꜣ", 0, "BI"],
			["𓉐","pr", 0, "BI"],
			["𓄖","pḥ", 0, "BI"],
			["𓌳","mꜣ", 0, "BI"],
			["𓏇","mj", 0, "BI"],
			["𓈗","mw", 0, "BI"],
			["𓏠","mn", 0, "BI"],
			["𓍋","mr, ꜣb", 0, "BI"],
			["𓌸","mr", 0, "BI"],
			["𓈘","mr", 0, "BI"],
			["𓎔","mḥ", 0, "BI"],
			["𓄟","ms", 0, "BI"],
			["penis 𓂸","mt", 0, "BI"],
			[" 𓅐 ","mt, m(w)t", 0, "BI"],
			["𓎟","nb", 0, "BI"],
			["𓏌","nw, in", 0, "BI"],
			["𓌰","nm", 0, "BI"],
			["𓇒","nn", 0, "BI"],
			["𓅘","nḥ", 0, "BI"],
			["𓄓","ns", 0, "BI"],
			["𓐩","nḏ", 0, "BI"],
			["𓇉","ḥꜣ", 0, "BI"],
			["𓄑","bḥ, ḥw", 0, "BI"],
			["𓈞","ḥm", 0, "BI"],
			["𓆰 ","ḥn", 0, "BI"],
			["𓁷 ","ḥr", 0, "BI"],
			["𓎿","ḥs", 0, "BI"],
			["𓌉","ḥḏ", 0, "BI"],
			["𓆼","ḫꜣ", 0, "BI"],
			["𓈍","ḫꜥ", 0, "BI"],
			["𓂤","ḫw", 0, "BI"],
			["𓆱","ḫt", 0, "BI"],
			["𓆞","ẖꜣ", 0, "BI"],
			["𓄚","ẖn", 0, "BI"],
			["𓂙 ","ẖn", 0, "BI"],
			["𓌨","ẖr", 0, "BI"],
			["𓅭","sꜣ", 0, "BI"],
			["𓐟 ","sꜣ", 0, "BI"],
			["𓐠","sꜣ", 0, "BI"],
			["𓇓","sw", 0, "BI"],
			["𓌢 𓌣","sn", 0, "BI"],
			["𓎝","sk", 0, "BI"],
			["𓆷","šꜣ", 0, "BI"],
			["𓆄","šw", 0, "BI"],
			["𓍲","šn", 0, "BI"],
			["𓍱","šs", 0, "BI"],
			["𓄞","šd", 0, "BI"],
			["𓐪","ḳd", 0, "BI"],
			["𓂓","kꜣ", 0, "BI"],
			["𓆎","km", 0, "BI"],
			["𓅠","gm", 0, "BI"],
			["𓐞","gs", 0, "BI"],
			["𓍘","ti", 0, "BI"],
			["𓇾 𓍔","tꜣ", 0, "BI"],
			["𓁶","tp", 0, "BI"],
			["𓍃","tm", 0, "BI"],
			["𓅷","ṯꜣ", 0, "BI"],
			["𓍑 𓍒","ḏꜣ", 0, "BI"],
			["𓈋","ḏw", 0, "BI"],
			["𓇥","ḏr", 0, "BI"],
			["𓊽","ḏd", 0, "BI"],
			["𓏙 𓂞","di", 0, "BI"],
			["𓆭","imꜣ, iꜣm", 0, "TRI"],
			["𓉺","iwn", 0, "TRI"],
			["𓋹","ꜥnḫ", 0, "TRI"],
			["𓊢","ꜥḥꜥ", 0, "TRI"],
			["𓎝","wꜣḥ", 0, "TRI"],
			["𓃂","wꜣb", 0, "TRI"],
			["𓄙","wḥm", 0, "TRI"],
			["𓄊","wsr", 0, "TRI"],
			["𓐙","mꜣꜥ", 0, "TRI"],
			["𓋞","nbw", 0, "TRI"],
			["𓄤","nfr", 0, "TRI"],
			["𓊹","nṯr", 0, "TRI"],
			["𓄂","ḥꜣt", 0, "TRI"],
			["𓋾","ḥḳꜣ", 0, "TRI"],
			["𓊵","ḥtp", 0, "TRI"],
			["𓆣","ḫpr", 0, "TRI"],
			["𓏅","ḫnt", 0, "TRI"],
			["𓊤","ḫrw", 0, "TRI"],
			["𓎸","ẖnm", 0, "TRI"],
			["𓌫 𓌬","sšm", 0, "TRI"],
			["𓀻","šps", 0, "TRI"],
			["𓌞","šms", 0, "TRI"],
			["𓏙 𓂞","rdi", 0, "TRI"],
			["𓇼","dwꜣ", 0, "TRI"],	
		 ], 
		symbolsOff:[], 
		symbolsHidden:[],
		
	
		},
	//====================================================================
	methods: {
		//-------------------------------------------------------------------
		//Deck_Switching
			handleFileChange(event) {
				const file = event.target.files[0];
				if (file) {
					const reader = new FileReader();
					reader.onload = (e) => {
					try {
						const parsedData = JSON.parse(e.target.result);
						this.symbolsHidden = Array.isArray(parsedData) ? parsedData : Object.values(parsedData);
						this.addAll(); 
						this.symbolsOff = this.symbolsOn;
						this.symbolsOn = this.symbolsHidden;
						this.symbolsOff = [];
					} catch (error) {
						console.error("Error parsing JSON:", error);
					}
					};
					reader.readAsText(file);
				}
			},

			download() {
				const jsonData = JSON.stringify(this.symbolsOn); // Convert the symbolsON data to a JSON string
				const blob = new Blob([jsonData], { type: 'application/json' }); // Create a Blob from the JSON string
				const fileUrl = URL.createObjectURL(blob); // Create a temporary URL for the Blob
				const link = document.querySelector('a#DL'); // Update the anchor element's href to the Blob URL for download
				link.href = fileUrl;
			},
		
		//-------------------------------------------------------------------
		//Off-Deck_Methods
				add() {
					const tmpIndex = this.symbolsOff.findIndex(symbol => symbol[1] === this.selectedSymbolChar);
					if (tmpIndex !== -1) {
						const tmp = this.symbolsOff[tmpIndex];
						this.symbolsOff.splice(tmpIndex, 1);
						this.symbolsOn.push(tmp);
					} else {
						console.log('Selected symbol not found in symbolsOff');
					}
				},

				addAll() {
					if (this.symbolsOff.length > 0) {
						this.symbolsOn.push(...this.symbolsOff);
						this.symbolsOff = [];
					} else {
						console.log('No symbols to add');
					}
				},
			
		
			
		//-------------------------------------------------------------------
		//On_Deck-Collections 
				Add_Selected_Deck(){
			
					const itemsToMove = this.symbolsOff.filter(symbol => symbol[3] ===  this.selectedType); //Grab items from offlist
					this.symbolsOff = this.symbolsOff.filter(symbol => symbol[3] !== this.selectedType);   //Udpate off list
					this.symbolsOn.push(...itemsToMove);											   //Update onList
					this.currCard = 0;
					this.correct = 0;
				},

				Remove_Selected_Deck(){
					const itemsToMove = this.symbolsOn.filter(symbol => symbol[3] === this.selectedType); //Grab items from on list
					
					this.symbolsOn = this.symbolsOn.filter(symbol => symbol[3] !== this.selectedType);    //Udpate onList
					this.symbolsOff.push(...itemsToMove);											  //Update oFflist
					this.currCard = 0;
					this.correct = 0;
				},

				Keep_Only_Selected_Deck(){
					this.addAll()
					const itemsToMove = this.symbolsOn.filter(symbol => symbol[3] !== this.selectedType)
					this.symbolsOff.push(...itemsToMove); //grab everything thats not selected value
					this.symbolsOn = this.symbolsOn.filter(symbol => symbol[3] === this.selectedType); 					  //Update Onlist
					this.currCard = 0;
					this.correct = 0;
				},

				
				Remove_All_Right(){
					const itemsToMove = this.symbolsOn.filter(symbol => symbol[2] == 1); //Grab items from on list
					itemsToMove.forEach((item) => {item[2] = 0;});
					this.symbolsOff.push(...itemsToMove); //grab everything thats not selected value
					this.symbolsOn = this.symbolsOn.filter(symbol => symbol[2] === 0); 		
					this.currCard = 0;
					this.correct = 0;
				},

				Shuffle_Deck() {
					// Fisher-Yates shuffle algorithm
					for (let i = this.symbolsOn.length - 1; i > 0; i--) {
						const j = Math.floor(Math.random() * (i + 1)); // Random index between 0 and i
						[this.symbolsOn[i], this.symbolsOn[j]] = [this.symbolsOn[j], this.symbolsOn[i]]; // Swap elements
					}
					this.currCard = 0;
					this.corrrect = 0;
				},


				Sort_Deck(){
					this.symbolsOn.sort((a, b) => a[1][0].localeCompare(b[1][0]) );
					this.symbolsOn.forEach(symbol => symbol[2] = 0)
					this.correct = 0;
				},

				Reset_Deck_Status(){
					this.symbolsOn.forEach(symbol => symbol[2] = 0)
					this.correct = 0;
				},


		//-------------------------------------------------------------------
		//Card-Methods
				remove() {
					if(this.symbolsOn[this.currCard][2] == 2) this.correct--;
					this.symbolsOn[this.currCard][2] = 0;
					const tmp = this.symbolsOn[this.currCard];
					this.symbolsOn.splice(this.currCard, 1);
					this.symbolsOff.push(tmp);
				},

				revealSymbol() { // Function to reveal the symbol translation
					this.revealCard = !this.revealCard;
				},

				firstCard(){
					this.currCard = 0
				},

				lastCard(){
					if (this.symbolsOn.length > 0) this.currCard = this.symbolsOn.length - 1;  // Set to last card
				},

				prevCard() { // Move to the previous card (with boundaries)
					if (this.currCard > 0) {
						this.currCard--;
						if(this.revealCard){
							this.revealCard = !this.revealCard;
						}
					}
				},
			
				nextCard() { // Move to the next card (with boundaries)
					if (this.currCard < this.symbolsOn.length - 1) {
						this.currCard++;
						if(this.revealCard){
							this.revealCard = !this.revealCard;
						}
					}
				},

				markWrong(){
					if(this.symbolsOn[this.currCard][2] === 2){
						this.correct--;
					}
					this.symbolsOn[this.currCard][2] = 1;
					this.revealCard = !this.revealCard;
				},

				markRight(){
					if(this.symbolsOn[this.currCard][2] !== 2){
						this.correct++;
						this.symbolsOn[this.currCard][2] = 2;
					}
					this.revealCard = !this.revealCard;
				},

				reset(){
					if(this.symbolsOn[this.currCard][2] === 2){
						this.correct--;
					}
					this.symbolsOn[this.currCard][2] = 0;
				},

				
		//-------------------------------------------------------------------
		//Event Handeling
		
			handleKeyPress(event) { // Handle key press events for space, left, and right clicks
				if (event.code === 'Space' || event.code === "PageDown") this.revealSymbol(); // Spacebar: Reveal the symbol
				else if (event.code === 'ArrowLeft') this.prevCard(); // Left arrow key: Previous card
				else if (event.code === 'ArrowRight') this.nextCard(); // Right arrow key: Next card
				else if (event.code === 'ArrowUp') this.markRight(); // Left arrow key: Previous card
				else if (event.code === 'ArrowDown') this.markWrong(); // Right arrow key: Next card
				else if (event.ctrlKey) this.lstCtrlKeyPress = Date.now();	
				else if (event.shiftKey) this.lstShiftKeyPress = Date.now()	
				else if (event.key === "Tab") {
						event.preventDefault();
						this.reset() 
				}
				event.target.blur(); //prevents space from activiating last activite target
			},

			handleMouseClick(event) {
				const currentTime = Date.now();
				
				// Prevent context menu on right-click (if the right-click event is TRIggered)
				if (event.type === 'contextmenu' && !event.target.closest('#Doc_Link')){
					event.preventDefault();
				}
		
				
				if(!event.target.closest('#Doc_Link')){
				if (currentTime - this.lstCtrlKeyPress <= this.keyPressTimeout) {
					if (event.button == 0) this.markWrong(); // Ctrl + Left Click: Previous card
					else if (event.button == 2) this.markRight(); // Ctrl + Right Click: Next card
				} else if (currentTime - this.lstShiftKeyPress <= this.keyPressTimeout) {
					if (event.button == 0) this.firstCard(); // Shift + Left Click: First card
					else if (event.button == 2) this.lastCard(); // Shift + Right Click: Last card
				
				} else if(event.target.tagName !== 'BUTTON' && event.target.tagName !== 'I'){
					if (event.button == 0) this.prevCard(); // Left Click: Previous card
					else if (event.button == 2) this.nextCard(); // Right Click: Next card
					else if (event.button == 1) this.revealSymbol(); // Middle Click: Reveal symbol
				}
				if(event.target.id !== 'Removed_Symbols') {
					event.target.blur(); // This removes the focus from the clicked button, so space bar doesnt activiate the last clicked button.
				}
				}
				//setTimeout(() => { event.target.classList.remove('selected');}, 50); // Keeps the 'selected' class for 200ms
				console.log('Button clicked:', event.target.id, event.button, event.target.tagName);
			},

			



	 },
	//====================================================================
	mounted() { 	
		this.$nextTick(() => {
			console.log('Vue is mounted and ready!');
			document.addEventListener('keydown', this.handleKeyPress);
			document.addEventListener('click', this.handleMouseClick);
			document.addEventListener('contextmenu', this.handleMouseClick);
			$('[data-toggle="tooltip"]').tooltip()
		});
	  },
  //====================================================================
	updated() {
		$('[data-toggle="tooltip"]').tooltip() 	
		//this.initTooltips();	// Reinitialize tooltips if the DOM updates
   },
	//====================================================================
	beforeDestroy() { // Clean up event listener
			document.removeEventListener('keydown', this.handleKeyPress);
			document.removeEventListener('click', this.handleMouseClick);
			document.removeEventListener('contextmenu', this.handleMouseClick);	
	 },
	//====================================================================
	created() {
		// fetch('/assets/default.json') // Adjust the path based on your structure
		// 	.then(response => response.json())
		// 	.then(data => {this.jsonData = data;})
		// 	.catch(error => console.error("Error loading JSON:", error));
		}	
	
});
});
			

