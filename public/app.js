

const xd = document.getElementById('search-input');
const order = document.getElementById('order');
const add = document.getElementById('add');
const arrows = document.querySelectorAll('#order span');
const menu = document.querySelector('.select-options');
const dropdownValue = document.querySelector('.dropdown_filter_select');
const selecValue = document.querySelector('.select-trigger span');
const bookEdit = document.querySelectorAll('.book_edit');
if(xd){
    xd.addEventListener('focus',()=>{
        xd.dataset.placeholder = xd.placeholder;
        xd.placeholder = '';
    });
    
    xd.addEventListener('blur',()=>{
        xd.placeholder = xd.dataset.placeholder;
    });
}



if(order){
    order.addEventListener('click', (e) => {
        menu.classList.toggle('active');
       
        arrows.forEach(a =>{
            a.classList.toggle('active');
        });
    });
    document.addEventListener('click', (e) => {
        if (!order.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove('active');
    
            arrows.forEach(a => {
                a.classList.remove('active');
            });
        }
    });
}

const dropdwon = document.querySelector('.dropdown_container');
const dropdownTag = document.querySelector('#tag_dropdown');



if(dropdwon){
document.addEventListener('click', (e) => {
    if (!dropdwon.contains(e.target)) {
        dropdwon.classList.remove('active');
    }
});
}

//tagger
if(dropdownTag){
    document.addEventListener('click', (e) => {
        if (!dropdownTag.contains(e.target)) {
            dropdownTag.classList.remove('active');
        }
    });
    const editor = document.querySelector('.tagger_textarea');
    dropdownTag.addEventListener('mousedown', (e) => {
        if (e.target.closest('.book_card_result')) {
            e.preventDefault();
        }
    });


    dropdownTag.addEventListener('click',(e)=>{
        const item = e.target.closest('.book_card_result');
        if(!item) return;

        const result = item.querySelector('.text_search');
        if(!result || !editor) return;
        console.log('result dropTag :' ,result);
        const id  = result.dataset.id;
        const name  = result.textContent.trim();

        console.log({id, name});

        const selection  = window.getSelection();
        if(selection && selection.isCollapsed){
            const node = selection.anchorNode;
            const offset = selection.anchorOffset;
            if(node && node.nodeType === Node.TEXT_NODE){
                const textBeforeCaret = node.textContent.slice(0, offset);
                 const match = textBeforeCaret.match(/@([\p{L}\p{N}_]{3,})$/u);
                 console.log('before:', textBeforeCaret);
                console.log('matche: ',match);
                const start = offset - match[0].length;
                const range = document.createRange();

                range.setStart(node, start);
                range.setEnd(node, offset);

                console.log(range.toString());

                const mention = document.createElement('span');

                mention.className = 'mention';
                mention.dataset.id = id;
                mention.textContent = `@${name}`;
                mention.contentEditable = 'false';

                range.deleteContents();
                range.insertNode(mention);
                dropdownTag.classList.remove('active');

                    //cursor set
                const space = document.createTextNode('\u00A0');
                mention.after(space);
                const caret = document.createRange();
                caret.setStartAfter(space);
                caret.collapse(true);

                selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(caret);

                editor.focus();
            }
        }
        

        console.log(cursor);
    });

    }





const li = document.querySelectorAll('.select-options li');

li.forEach(l=>{
    l.addEventListener('click',()=>{
        console.log('testkk',l.dataset.value);
        selecValue.textContent = l.textContent;
        menu.classList.remove('active');
        sortBooks(l.dataset.value);
        arrows.forEach(a => {
            a.classList.remove('active');
        });
    });
});
function sortBooks(value){
    console.log('sortuje');
  const books =  Array.from(document.querySelectorAll('.book_card'));
    books.sort((a,b) =>{
        if(value === "rating"){
            const bookA = a.dataset.rating;
            const bookB = b.dataset.rating;
                 return    Number(bookB) -  Number(bookA)
        }
        if(value === "recency"){
            const dateA = a.dataset.recency;
            const dateB = b.dataset.recency;
           return new Date(dateB) - new Date(dateA)
        }
        if(value === "title"){
            const titleA = a.dataset.title;
            const titleB = b.dataset.title;
            return titleA.localeCompare(titleB)
        }
    });
    // console.log(books.map(book => ({
    //     title: book.dataset.title,
    //     rating: book.dataset.rating,
    //     date: book.dataset.recency
    // })));
    const columns = document.querySelectorAll('.books_column');
    console.log(columns);
    columns.forEach(column => {
        column.innerHTML = '';
    });
    books.forEach((book, index) =>{
        columns[index % columns.length].appendChild(book);
    });
}

//sortBooks("rating");
//sortBooks("recency");
//sortBooks("title");
//mayube change to a href 

// bookEdit.forEach(book =>{
//     book.addEventListener('click',(e)=>{
//         const bookCard = e.currentTarget.closest('.book_card');
//         window.location.href = `/book/${bookCard.id}`;
      
//     })
// });


const bookContainer = document.querySelector('.books_content');
if(bookContainer){
bookContainer.addEventListener('click',(e)=>{
    console.log('target',e.target);
    const edit = e.target.closest('.book_edit');
    console.log('edittt', edit);
    if(!edit) return;
    const book = edit.closest('.book_card');
    console.log(book);
    const bookid = book.dataset.id;
    console.log('edit btn ',bookid);
    window.location.href = `/book/${bookid}/edit`;
});
}







const dateInput = document.getElementById("date_read");
if(dateInput){
    dateInput.addEventListener("click", () => {
        dateInput.showPicker();
    });
}

let validT;
const formId = document.getElementById('addForm');
const field = document.querySelector('fieldset');
const addBtn = document.getElementById('addBtn');
if(formId){
    formId.addEventListener('submit',()=>{
        const valid = isValidRadio();
        if(valid){
            addBtn.textContent = 'Adding...'
            addBtn.classList.add('loading');
            formId.classList.add('loading')
         //   field.disabled = true;
          //  field.style.filter = "blur(1px)";
           
        }else{
            return false;
        }
    })
}
function isValidRadio() {
    clearTimeout(validT);

    const rating = document.querySelector('.rating');
   
    const radios = document.querySelectorAll('.rating input[name="rating"]');

    rating.classList.remove('error');
    rating.classList.add('reset');
    void rating.offsetWidth;
    
    rating.classList.remove('reset');
    let valid = formId.checkValidity();

    if (!valid) {
        formId.reportValidity();
    }
    const selected = [...radios].some(r => r.checked);

    if (!selected) {
        rating.classList.add('error');

        validT = setTimeout(() => {
            rating.classList.remove('error');
        }, 3000);

        valid = false;
    }

    return valid;
}


//resize observer 
const book_content = document.querySelector('.books_content');
let columnCount = 0;
let targetColumn = 0;
const observer = new ResizeObserver(([entry])=>{
const {width} = entry.contentRect
    console.log(`W: ${width}px`);
   
    if(width >= 1450){
        columnCount=4;
    }else if(width >=1200){
        columnCount=3;
    }else if(width >= 850){
        columnCount=2;
    }else{
        columnCount=1;
    }
    if(targetColumn !== columnCount){
        targetColumn = columnCount;
        modeLayout(targetColumn)
    }
});

observer.observe(book_content);

function modeLayout(columCount){
    const allBookCard = Array.from(book_content.querySelectorAll('.book_card'));
    book_content.innerHTML = '';

    const columnsElements = [];
    for(let i =0;i<columCount;i++){
        const col = document.createElement('div');
        col.className = 'books_column';
        book_content.appendChild(col);
        columnsElements.push(col); 
    }
    allBookCard.forEach((card, index) => {
             const targetColumnIndex = index % columCount;
             columnsElements[targetColumnIndex].appendChild(card);
           });
}

///search bar 

const formek  = document.querySelector('form');
const formekWidth  = formek.getBoundingClientRect().width;
 const rect = formek.getBoundingClientRect();
 const left = rect.left + window.scrollX;
 console.log('left px: ',left);


const searchInput = document.getElementById('search-input');



let debounce;

let controller;

searchInput.addEventListener('input',(e)=>{
    const value = e.target.value.trim();
    console.log('value: ',value);
    if (value.length < 3) {
        clearTimeout(debounce);
        if(controller){
            controller.abort()
         } 
        dropdwon.classList.remove('active');
        return;
    }
        clearTimeout(debounce)
        debounce = setTimeout(()=>dataRead(value) ,300);

 });


function renderDropdownResults(results, count){
    const resultsContainer = document.querySelector('.search_results');
     const headerCount = document.querySelector('.header_search_results');

    console.log('test search ',results);

        headerCount.textContent = count;
        //czyszczenie poprzednich wynikow
        resultsContainer.innerHTML = '';

        results.slice(0, 5).forEach(book => {
            const item = document.createElement('div');
            item.classList.add('search_result_item');

            item.innerHTML = `
             <div class="book_card_result">
                 <div class="book_card_compact_info">
                    <a href="/book/${book.id}">
                         <span class="img_book"></span>
                    </a>
                 </div>
                 <a class ="text_search" href="/book/${book.id}"></a>
             </div>
         `;
         item.querySelector('.text_search').textContent= book.title;
         resultsContainer.appendChild(item);
        });
}

async function dataRead(value){
  const data =   await gameSearch(value)
    console.log('dane szukaj ',data);
    if(data === undefined){
        console.log('undeigned szukaj');
        return;
    }
    if (!data){
        console.log('Error');
        renderMessage('Error');
        showDropdown();
        return;
    }
    if(data.length === 0){
        console.log('0 szukaj');
        //dodac klasa zeby bylo na srodku 
        renderMessage('No data',0);
        showDropdown();
        return;
    }
        renderDropdownResults(data,data.length);
        showDropdown();
}

function renderDropdownTagResults(results, count){
    const resultsContainer = document.querySelector('#tag_dropdown .search_results');
     const headerCount = document.querySelector('#tag_dropdown .header_search_results');

    console.log('test search ',results);

        headerCount.textContent = count;
        //czyszczenie poprzednich wynikow
        resultsContainer.innerHTML = '';

        results.slice(0, 5).forEach(book => {
            const item = document.createElement('ul');
            item.classList.add('search_result_item');

            item.innerHTML = `
             <li class="book_card_result">
                 <span class ="text_search" data-id="${book.id}"></span>
             </li>
         `;
         item.querySelector('.text_search').textContent= book.title;
         resultsContainer.appendChild(item);
        });
}






async function dataReadTag(value){
    const data =   await gameSearch(value)
      console.log('dane szukaj ',data);
      if(data === undefined){
          console.log('undeigned szukaj');
          return;
      }
      if (!data){
          console.log('Error');
          renderMessage('Error');
          showDropdownTag();
          return;
      }
      if(data.length === 0){
          console.log('0 szukaj');
          //dodac klasa zeby bylo na srodku 
          renderMessage('No data',0);
          showDropdownTag();
          return;
      }
        renderDropdownTagResults(data,data.length);
          showDropdownTag();
  }




function showDropdown(){
   // const rect = formek.getBoundingClientRect();
    dropdwon.classList.add('active');
  //  dropdwon.style.left = `${rect.left + window.scrollX}px`;
//dropdwon.style.width = `${rect.width}px`;
}
function showDropdownTag(){
    dropdownTag.classList.add('active');
}
function renderMessage(text,count = ''){
    const resultsContainer = document.querySelector('.search_results');
    const headerCount = document.querySelector('.header_search_results');

    headerCount.textContent = count;

    resultsContainer.innerHTML = '';

    const message = document.createElement('div');
    message.classList.add('search_result_item');
    message.textContent = text;
    resultsContainer.appendChild(message);

}
 async function gameSearch(value){
     if(controller){
        controller.abort()
     } 
     controller = new AbortController();
    try{
       const res = await fetch(`/api/search?value=${encodeURIComponent(value)}`,{
           signal: controller.signal
       });
       console.log('rest',res);
       if (!res.ok) {
           throw new Error(`Server returned ${res.status}`);
       }
     
       const data = await res.json();
     
       return data;   
       
       }catch(err){
        if (err.name === 'AbortError') {
            console.log('Request was cancelled');
            return undefined
          } else {
            console.log('Request failed:', err);
          }
        return null;
    }
 }


 //update 


 // -> books_column
const editBtn = document.querySelector('#editBtn');


if(editBtn){
    editBtn.addEventListener('submit',(e)=>{
        const bookID = document.querySelector('#editForm').getAttribute('data-id');
        e.preventDefault();
        editFormdb(bookID)
    })
}



async function editFormdb(id){
    try{
        const res = await fetch(`/edit/${id}`,{
            method: 'PATCH',
            body: JSON.stringify()
        });
        console.log('rest',res);
             
        }catch(err){
            console.log(err);
     }
}


//tag area 
function tagArea(){
const tag = document.querySelector('#tag');
const textarea = document.querySelector('.area_wrapper');
const textareaData = document.querySelector('.area_wrapper .tagger_textarea');
let debounceTag;
if (!tag || !textarea) return;

    tag.addEventListener('click', () => {
        textarea.hidden = !textarea.hidden;
      
        if (!textarea.hidden) {
            textareaData.focus();
        }
    });
    textarea.addEventListener('input',(e)=>{
       // const value = e.target.value.trim();
        const value = textarea.textContent.trim();
        console.log('value: ',value);
        const match = value.match(/@([\p{L}\p{N}_]{3,})$/u);

        if (!match) {
            clearTimeout(debounceTag);
            if(controller){
                controller.abort()
             } 
             dropdownTag.classList.remove('active');
            return;
        }
        const searchValue = match[1];
            clearTimeout(debounceTag)
            debounceTag = setTimeout(()=>dataReadTag(searchValue) ,300);
    
     });
  
    document.addEventListener('click', (e) => {
        if (!tag.contains(e.target) && !textarea.contains(e.target)) {
            console.log('Text area');
            textarea.hidden = true;
        }
    });
}

function extractAttributes(element) {
    let attr =[]
   

    for (const match of element.matchAll(/(\w+)="([^"]*)"/g)) {
        attr.push(`${match[1]}, ${match[2]}`);
    }
    return attr;
   
  }


  extractAttributes('<span class="red"></span>')

  extractAttributes('<meta charset="UTF-8" />')



  function calculateTips(mealPrice, customTip) {
      let ddd = mealPrice.slice(1);
      let val = Number(ddd);
    let value =[];
    [15,20,parseFloat(customTip)].forEach(e=>{
        let m = e*val/100
        value.push(`$${m.toFixed(2)}`)
    })
    return value;
  }

  calculateTips("$10.00", "25%")



  function adjustThermostat(currentF, targetC) {
    let data  = (targetC * 1.8) + 32;
    console.log(data);
    if(data === currentF){
        return 'Hold'
    }else if(data > currentF){
        let sub  = data - currentF
        return `Heat: ${sub.toFixed(1)} degrees Fahrenheit`
    }else{
        let re  = currentF - data
        return `Cool: ${re.toFixed(1)} degrees Fahrenheit`
    }

  
  }
  adjustThermostat(72, 18)
  adjustThermostat(70, 25)
  //adjustThermostat(32, 0)

  function sockPairs(pairs, cycles) {
      let initalCount = pairs*2
    for(let i =cycles;i>0;i--){
        if(i %2 === 0){
            initalCount--
            if(initalCount === 0){
                return 0;
            }
        }
        if(i %3 === 0){
            initalCount++
        }
        if(i %5 === 0){
            initalCount--
            if(initalCount === 0){
                return 0;
            }
        }
        if(i %10 === 0){
            initalCount+=2
        }
    }
    return  Math.floor(initalCount/2);
  }

  sockPairs(2, 5)


  function mask(card) {
      let dd = card.slice(-4);
      let first  = card.slice(0,-4)
        
     return first.replace(/\d/g,'*')+dd;
  }
  mask("4012-8888-8888-1881")



  function wiseSpeak(sentence) {
      let words = ["have", "must", "are", "will", "can"]

      //fot
      let punctuation = sentence.slice(-1);
      //without dot 
      let text = sentence.slice(0, -1);
      //split data 
      let sentenceWords = text.split(" ");

     let data =  sentenceWords.findIndex(word => words.includes(word.toLowerCase()))
    console.log(data);

    let wordData  = sentenceWords.slice(0,data+1)
    let wordData2 = sentenceWords.slice(data+1)
    
    let ddd = wordData.map(w => w.toLowerCase())
    let one = wordData2[0] = wordData2[0][0].toUpperCase() + wordData2[0].slice(1);
    return `${one} ${wordData2.slice(1).join(" ")}, ${ddd.join(" ")}${punctuation}`;
  }


  wiseSpeak("You must speak wisely.")



  function validate(email) {
    let check  =  email.split('@');
    if(check.length != 2){
        return false;
    }
    let [local, domain] = email.split("@");

   
    if(!/^[a-zA-Z0-9._-]+$/.test(local)){
        return false;
    } 
    
    if(local.startsWith('.') || local.includes('..') || local.endsWith('.')){
        return false;
    }
    if(!/\.[a-zA-Z]{2,}$/.test(domain)){
        return false;
    } 
    if(domain.startsWith('.') || domain.includes('..')){
        return false;
    }
    return true;
  }


  validate("a@b.cd")


  function favoriteSongs(playlist) {
  
    return playlist.sort((a,b)=> b.plays -a.plays).slice(0, 2).map(e=>e.title);
  }
  favoriteSongs([{"title": "Sync or Swim", "plays": 3}, {"title": "Byte Me", "plays": 1}, {"title": "Earbud Blues", "plays": 2} ])


  function stripTags(html) {

    return html.replace(/<[^>]*>/g,'');
  }
  stripTags('<a href="#">Click here</a>')


  function count(text, pattern) {
      let count = 0
      let index = text.indexOf(pattern);
    while(index !== -1){
       
        
            count++;
            index = text.indexOf(pattern, index + 1);
        
    }
    return count;
  }

  count('101010101010101010101', '101')


  function to12(time) {
    let h = Number(time.slice(0,2))
    let m = time.slice(2)
    let check;
    console.log(h,m);
  
    if(h> 12){
        h=h-12
        check = 'PM'
    }else if(h ===0){
        h =12;
        check = 'AM'
    }else if(h===12){
        
        check = 'PM'
    }else{
        check = 'AM'
    }
    return `${h}:${m} ${check}`;
  }

  to12("0030");



  function dive(map, coordinates) {
    const [row, col] = coordinates;
    const cell = map[row][col];
    if(cell === 'O'){
        
        return map.flat().filter(e => e === "O").length === 1 ?  "Recovered" : "Found";
    }else if(cell === '-'){
        return"Empty";
    }else{
        return"Found";
    }
  }



    dive([[ "-", "X"], [ "-", "X"], [ "-", "O"]], [2, 0])



    function battle(ourTeam, opponent) {
        let words1 = ourTeam.split(' ');
        let words2 = opponent.split(' ');
        let oW =0;
        let oppW = 0;
       
        for(let i=0;i<words1.length;i++){
            let ourScore = 0;
            let opponentScore = 0;
            for (const letter of words1[i]) {
               let  value = letter.toLowerCase().charCodeAt(0) - 96;

               if(letter === letter.toUpperCase()){
                   value *=2;
               }
               ourScore+= value
            }
            for (const letter of words2[i]) {
                let  value = letter.toLowerCase().charCodeAt(0) - 96;

                if(letter === letter.toUpperCase()){
                    value *=2;
                }
                opponentScore+= value
            }
            if(opponentScore > ourScore){
                oppW++;
            }else if(opponentScore< ourScore){
                oW++;
            }

        }

        if(oW>oppW){
            return 'We win'
        }else if(oppW>oW){
            return 'We lose'
        }else{
            return 'Draw'
        }

      }


      battle("hello world", "hello word");



      function hexToDecimal(hex) {
          let value;
          let result=0;
        for (const letter of hex) {
            if(letter >='0' && letter <= '9'){
                value = Number(letter);
            }else{
                value = letter.toUpperCase().charCodeAt(0) - 55;
            }
            result = result * 16 + value;
        }

        return result;
      }   




      hexToDecimal("15")




      function launchFuel(payload) {
        let result  = 0;
        let start = payload
        console.log('first',start);
        while(start>=1){
            start= start/5
            result+=start;
            console.log('second',start);
        }   
        return result.toFixed(1);
      }

      launchFuel(50)



      function complementaryDNA(strand) {
        let word='';
        for(let i= 0;i<strand.length;i++){
           if(strand[i] === 'A') {
            word+='T' 
           }else if(strand[i] === 'T'){
            word+='A' 
           }else if(strand[i] === 'C'){
            word+='G'
           }else if(strand[i] === 'G'){
            word+='C'
           } 
        }
        return word;
      }

      function complementaryDNA(strand) {
        const pairs = {
            A: 'T',
            T: 'A',
            C: 'G',
            G: 'C'
        };
    
        let word = '';
    
        for (const letter of strand) {
            word += pairs[letter];
        }
    
        return word;
    }
      complementaryDNA("ACGT");




      function moonPhase(dateString) {
        let start = new Date('2000-01-06')
        let date = new Date(dateString);
        const elapsedDayes = (date.getTime() - start.getTime())/(1000 * 60 * 60 * 24);
        const cycleDay = (elapsedDayes % 28) + 1;
        if(cycleDay<8){
            return 'New'
        }else if(cycleDay>7 && cycleDay<15){
            return 'Waxing'
        }else if(cycleDay>14 && cycleDay <22){
            return 'Full'
        }else if(cycleDay >21 && cycleDay <29){
            return 'Waning'
        }
      
      }

      moonPhase("2000-01-12");


      function goldilocksZone(mass) {
          let calc =[];
       let ddd =   Math.sqrt(Math.pow(mass, 3.5));
       let start = Number((ddd*0.95).toFixed(2));
       let end =  Number((ddd * 1.37).toFixed(2));
       calc.push(start)
       calc.push(end)
        return calc;
      }

      goldilocksZone(1);


      function findLandingSpot(matrix) {
          let safestSpot=[];
          let lowestDanger=Infinity;
          let danger;
        for(let i=0;i<matrix.length;i++){
            for(let j=0;j<matrix[i].length;j++){
                if(matrix[i][j] === 0){
                    danger  = 0;
                    if(i >0){
                        danger+=matrix[i - 1][j]
                    }
                    if(i<matrix.length-1){
                        danger+=matrix[i + 1][j]
                    }
                   if(j>0){
                    danger+=matrix[i][j-1]
                   }
                   if(j<matrix[i].length-1){
                    danger+=matrix[i][j+1] 
                   }
                }
                if(danger< lowestDanger){
                    lowestDanger = danger;
                    safestSpot=[i,j];                   
                }
            }
        }
          return safestSpot;
      }
      findLandingSpot([[9, 0, 3], [7, 0, 4], [8, 0, 5]]);




      function sendMessage(route) {
          let sum  = 0;
          route.forEach(e =>{
              sum +=e
          });
        let data  = sum/300000+0.5*(route.length-1)
        return data.toFixed(4);
      }


      sendMessage([384400, 384400]);




      function hasExoplanet(readings) {
        let value;
        let result=[];
      for (const letter of readings) {
          if(letter >='0' && letter <= '9'){
              value = Number(letter);
          }else{
              value = letter.toUpperCase().charCodeAt(0) - 55;
          }
          result.push(value);
      }
      const sum = result.reduce(function(accumulator, currentValue) {
        return accumulator + currentValue;
      },0)
      const avg = sum / result.length
      return result.some(v =>v <=avg *0.8);
      }



      hasExoplanet("665544554");


      function classification(temp) {
        if(temp < 3700){
            return "M"
        }else if(temp > 3699 && temp < 5200){
            return "K"
        }else if(temp > 5199 && temp < 6000){
            return "G"
        }else if(temp > 5999 && temp < 7500){
            return "F"
        }else if(temp > 7499 && temp < 10000){
            return "A"
        }else if(temp > 9999 && temp < 30000){
            return "B"
        }else{
            return "O"
        }
      }

      classification(210000);



      function format(seconds) {
          if(seconds < 60 ){
           return  `0:${String(seconds).padStart(2, "0")}`
          }else if(seconds <3600 ){
            const mm = Math.floor((seconds/60))
            const ss = seconds%60
            return `${mm}:${String(ss).padStart(2, "0")}`
          }else if(seconds > 3599){
              const hh = Math.floor((seconds/3600))
            const mm = Math.floor(((seconds -(hh*3600))/60))
            const ss = seconds%60
            if(mm<10){
                return `${hh}:0${mm}:${ss}`
            }else{
                return `${hh}:${mm}:${ss}`
            }
           
          }
      }

      format(60);



      function checkStrength(password) {
        let special = ['!','@','#','$','%','^','&','*'];
        let length = 8;
        let letter = /[a-z]/;
        let uletter = /[A-Z]/;
        let numbers = /[0-9]/;
        let rule=0;
        if(password.length >= length){
            rule++;
            console.log('length',rule);
        }
         if(special.some(e=>password.includes(e))){
            rule++;
            console.log('special',rule);
        }
        if(letter.test(password) && uletter.test(password)){
            rule++;
            console.log('letter',rule);
        }
        if(numbers.test(password)){
            rule++;
            console.log('numbers',rule);
        }
        if(rule <2){
            return 'weak'
        }else if(rule <4){
            return 'medium';
        }else{
            return 'strong'
        }

      }

      checkStrength("qwerty12345")

      function checkStrength(password) {
        let special = ['!','@','#','$','%','^','&','*'];
        const checks =[password.length >=8,
            special.some(e=>password.includes(e)),
            /[a-z]/.test(password) && /[A-Z]/.test(password),
            /[0-9]/.test(password)
        ];
        const rule = checks.filter(Boolean).length;
       return rule < 2? 'weak' : rule < 4 ? 'medium' : 'strong'; 
      }

      function toBinary(decimal) {
        let reminder ='';
        while(decimal !=0){
          let xd =  decimal%2
          console.log(xd);
            reminder +=xd
            decimal = Math.floor(decimal/2)
        }
        return reminder.split("").reverse().join("");
      }


      toBinary(12);




      function toDecimal(binary) {
          let sum=0;
        for(let i =0; i<binary.length;i++){
            sum += Number(binary[i]) * Math.pow(2, binary.length - 1 - i);
        }
        return sum;
      }

      toDecimal("101");



      function sequence(n) {
          let test ='';
        for(let i=1;i<n+1;i++){
            test+=i
        }
        return test;
      }

      sequence(5);


      function formatNumber(number) {

        return `+${number.slice(0, 1)} (${number.slice(1, 4)}) ${number.slice(4, 7)}-${number.slice(7)}`;
      }
      formatNumber("05552340182")

      //"+1 (555) 435-4792"


      function getLongestWord(sentence) {
         
        let xd = sentence.slice(0,-1).split(' ');
        let max =xd[0];
        xd.slice(1).forEach(e=>{
            if(e.length > max.length){
                max = e
            }
        })
        return max;
      }
      getLongestWord("Coding challenges are fun and educational.");



      function navigate(commands) {
       
        let history =['Home'];
        let currentIndex = 0;
        commands.forEach(c=>{
            if(c.startsWith("Visit")){
                history.push(c.slice(6));
                currentIndex++;
            }else if(c === 'Back' && currentIndex > 0){
                currentIndex--;
            }else if(c === 'Forward'  && currentIndex < history.length - 1){
                currentIndex++
            }
        })
        return history[currentIndex];
      }


      navigate(["Forward"])


      function isSpam(number) {
        const checks =[number.slice(1, number.indexOf(' ')),
        number.slice(number.indexOf('(') + 1, number.indexOf(')')),
        number.slice(number.length-8,number.length-5),
        number.slice(-4)
        ];
        const [countryCode, areaCode, three, last] = checks;
        console.log('country:', countryCode.length > 2 || !countryCode.startsWith('0'));
       if(countryCode.length > 2 || !countryCode.startsWith('0')){
      
           return true
       }
       console.log('area:', Number(areaCode) > 900 || Number(areaCode) < 200);
       if(Number(areaCode) > 900 || Number(areaCode) < 200){
       
        return true
         }
         const sum = three.split('').reduce(function(accumulator, currentValue) {
            return accumulator + Number(currentValue);
          },0)
          console.log('sum:', sum, last.includes(String(sum)));
          if(last.includes(String(sum))){
         
              return true;
          }
          const onlyDigits = number.replace(/\D/g, "");
          let digits = /(\d)\1{3,}/;
          console.log('repeated:', /(\d)\1{3,}/.test(onlyDigits));
          if(digits.test(onlyDigits)){
            
              return true;
          }
          return false;
      }


      isSpam("+0 (555) 564-1987")


      function sort(emails) {
        emails.sort((a, b) => {
            const [usernameA, domainA] = a.split("@");
            const [usernameB, domainB] = b.split("@");
    
            const result = domainA.localeCompare(
                domainB,
                undefined,
                { sensitivity: "base" }
            );
    
            return result || usernameA.localeCompare(
                usernameB,
                undefined,
                { sensitivity: "base" }
            );
        });
    
        return emails;
    }


      sort(["jill@mail.com", "john@example.com", "jane@example.com"])


      function speeding(speeds, limit) {
        let ddd =[]
        speeds.forEach((e,i)=>{
            if(e>limit){
                ddd.push(e-limit)
            }
        }

        )
        const sum = ddd.reduce(function(accumulator, currentValue) {
            return accumulator + currentValue;
          },0)
        return ddd.length === 0 ? [0,0] : [ddd.length,sum/ddd.length];
      }


      speeding([58, 50, 60, 55], 55);



      function nthPrime(n) {
        let prime =[]
       
        for(let i=2;prime.length<n;i++){
            let isPrime = true;
            for (let j=2;j<i;j++){
                if(i %j ===0){
                    isPrime = false;
                    break;
                }
              
               
            }
            if(isPrime){
                prime.push(i)
            }
           
        }
      
        return prime[n-1];
      }

      nthPrime(5)


      function secondLargest(arr) {

        return [...new Set(arr)].sort((a, b) => b - a)[1];
      }


      secondLargest([1, 2, 3, 4]);


      function isPerfectSquare(n) {
       let ddd = Number.isInteger(Math.sqrt(n))
       console.log(ddd);
       if(ddd*ddd === n){
           return true;
       }else{
           return false;
       }
    }

    isPerfectSquare(99);


    function isMirror(str1, str2) {
        let revert ='';
        let ddd =str1.replace(/[^\p{L}]/gu, "")
        let ddd2 =str2.replace(/[^\p{L}]/gu, "")
        for(let i=ddd.length-1;i>=0;i--){
            revert+=ddd[i]
        }
        console.log(revert);
      
            return revert === ddd2;
      
      }

      isMirror("Hello World", "dlroW-olleH");



      function spookify(boo) {
       let ddd =  boo.replace(/[_-]/g, "~")
       let result =''
       let count =0;
       for(let i=0;i<ddd.length;i++){
        if(ddd[i]=== '~'){
            result+=ddd[i];
        }else{
            if(count % 2=== 0){
                result+=ddd[i].toUpperCase();
                count++;
            }else{
                result+=ddd[i].toLowerCase();
                count++;
            }
        }
        
       }
       
        return result;
      }



      spookify("hello_world")



      function digitsOrLetters(str) {
        let digits = str.replace(/[a-zA-Z]/g,"");
        let letters = str.replace(/[0-9]/g,"");
        console.log(letters);
        console.log(digits);
        if(letters.length === digits.length){
            return 'tie'
        }else if(letters.length > digits.length){
            return 'letters'
        }else{
            return 'digits'
        }
       
      }

      digitsOrLetters("a1b2c3d");




      function numberOfVideos(videoSize, videoUnit, driveSize, driveUnit) {
        const units = {
            B: 1,
            KB: 1000,
            MB: 1000 ** 2,
            GB: 1000 ** 3,
            TB: 1000 ** 4
        };
        if(videoUnit != 'MB' && videoUnit != 'B' && videoUnit != 'KB' && videoUnit != 'GB'){
            return 'Invalid video unit'
        }
        if(driveUnit != 'TB' && driveUnit != 'GB'){
            return 'Invalid drive unit'
        }
        const videoBytes = videoSize * units[videoUnit];
        const driveBytes = driveSize * units[driveUnit];
        return parseInt(driveBytes/videoBytes)
      }


      numberOfVideos(1.5, "GB", 2.2, "TB");




      function numberOfFiles(fileSize, fileUnit, driveSizeGb) {
        const units = {
            B: 1,
            KB: 1000,
            MB: 1000 ** 2,
            GB: 1000 ** 3,
            TB: 1000 ** 4
        };
        const data = fileSize * units[fileUnit];
        const driver  = driveSizeGb * units['GB'];
        return parseInt(driver/data);
      }


      numberOfFiles(4096, "B", 1.5);



      function numberOfPhotos(photoSizeMb, hardDriveSizeGb) {
      
        return  parseInt((hardDriveSizeGb*1000)/photoSizeMb);
      }

      numberOfPhotos(3.5, 750);




//letter.toLowerCase().charCodeAt(0) - 96;
//letter.toLowerCase().charCodeAt(0) - 55;
      function verify(message, key, signature) {
          let mes =0;
          let k =0;
          let lm = message.replace(/[^a-zA-Z]/g,"");
          let lk = key.replace(/[^a-zA-Z]/g,"");
        for(let i =0;i<lm.length;i++){
            if(lm[i] === lm[i].toUpperCase()){
                mes+= lm[i].toUpperCase().charCodeAt(0) - 38; 
            }else{
                mes+= lm[i].toLowerCase().charCodeAt(0) - 96; 
            }
           
        }
        for(let i =0;i<lk.length;i++){
            if(lk[i] === lk[i].toUpperCase()){
                k+= lk[i].toUpperCase().charCodeAt(0) - 38; 
            }else{
                k+= lk[i].toLowerCase().charCodeAt(0) - 96; 
            }
          
        }
        console.log(mes);
        console.log(k);
        console.log(mes+k);
        return  (mes+k)=== signature;
      }


      verify("Is this valid?", "Yes", 233);


      function costToFill(tankSize, fuelLevel, pricePerGallon) {

        return '$'+((tankSize-fuelLevel)*pricePerGallon).toFixed(2);
      }


      costToFill(20, 0, 4.00);




      function combinations(cards) {
        

        return silnia(52)/(silnia(cards)*silnia(52-cards));
      }  


      function silnia(n){
        if(n <= 1){
            return 1;
        }
        return n * silnia(n-1)
      }

      function combinations2(cards) {
        

        return silnia(52)/(silnia(cards)*silnia(52-cards));
      }  


      combinations(52)

      function itSIlnia(n){
          let result  =1;
          for(let i = 2; i<=n;i++){
            result*=i;
          }
          return result;
      }

      function itSIlnia(n){
        let result  =1;

        for(let i = 1 ; i<=n;i++){
          result = result * (52-i+1)/i;
        }
        return result;
    }

    itSIlnia(2);







    function getWeekday(dateString) {
        let date = new Date(dateString);
        return  new Intl.DateTimeFormat('en-US', {
            weekday: 'long'
        }).format(date);
      }


      getWeekday("2025-11-06");




      function buildMatrix(rows, cols) {
        let result =[];
        for(let i =0;i<rows;i++){
            let row = [];
            for(let j = 0;j<cols;j++){
                row.push(0);
            }
            result.push(row)
        }


        return result;
      }


      buildMatrix(2, 3);




      function canPost(message) {
        if(message.length <=40){
            return 'short post'
        }else if(message.length >40 && message.length <=80){
            return 'long post'
        }else{
            return 'invalid post'
        }
       
      }

      canPost("Hello world")


      function imageSearch(images, term) {
          let result =[]
        images.forEach(i=>{
            if(i.toLowerCase().includes(term.toLowerCase())){
                result.push(i)
            }
        })
        return result;
      }

      imageSearch(["Sunset.jpg", "Beach.png", "sunflower.jpeg"], "sun")
      imageSearch(["dog.png", "cat.jpg", "parrot.jpeg"], "dog");




      function countWords(sentence) {

        return sentence.split(' ').length;
      }

      countWords("Hello world");



      function infected(days) {
        let result  =1
       
     
        if(days>0){
            for(let i =1;i<=days;i++){
               
                result *=2;
                if(i%3 ===0 ){
                    result   -= Math.ceil(result * 0.2)
                }
            }
        }

        return parseInt(result);
      }


      infected(1)


      function findWord(matrix, word) {
          let ruslt =[]
        const first = word[0];
       

        const directions = [
            [0, 1],  
            [0, -1], 
            [1, 0],  
            [-1, 0]  
        ];

        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < matrix[i].length; j++) {
                if (matrix[i][j] === first) {
                  
                    for (const [dx, dy] of directions) {
                        let match = true;
                    
                        for (let k = 1; k < word.length; k++) {
                            const row = i + dx * k;
                            const col = j + dy * k;
                            if (
                                row < 0 ||
                                row >= matrix.length ||
                                col < 0 ||
                                col >= matrix[row].length ||
                                matrix[row][col] !== word[k]
                            ) {
                                match = false;
                                break;
                            }

                        }
                        if (match) {
                            return [
                                [i, j],
                                [
                                    i + dx * (word.length - 1),
                                    j + dy * (word.length - 1)
                                ]
                            ];
                        }
                    }                    
                }
               
            }
        }
        return ruslt;
      }


    

      findWord([["a", "c", "t"], ["t", "a", "t"], ["c", "t", "c"]], "cat");



      function count(str) {
        let vowels = ['a','e','i','o','u']
      let v1 =0;
      let v2 = 0;
       str = str.replace(/[^a-zA-Z]/g, '');

       str.toLowerCase().split('').forEach(w=>{
           if(vowels.includes(w)){
               v1++
           }else{
               v2++
           }
       })
       return [v1,v2];
      }


      count("Hello World");



      function getExtension(filename) {
        const index  = filename.lastIndexOf('.')
        if(index === -1){
            return "none"
        }else if(filename.slice(index+1).length >0){
            return filename.slice(index+1)
        }else{
            return "none"
        }
       
         
      }

      getExtension("final.draft.");


      function generateSlug(str) {
       
        return str.toLowerCase().trim().replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '%20')
      }


      generateSlug("  ?H^3-1*1]0! W[0%R#1]D  ");


      function capitalize(paragraph) {

        return paragraph.replace(/(^\s*|[.!?]+\s*)([a-z])/gi, (prefix, letter) => {
            return prefix + letter.toUpperCase();
        });
      }
      


      capitalize("this is a simple sentence.");


      function adjustThermostat(temp, target) {

        return temp < target ? 'heat' : temp > target ? 'cool' : 'hold';
      }

      adjustThermostat(68, 72);


      function getWords(paragraph) {
        const result ={};
        paragraph.toLowerCase().trim().split(/\s+/).forEach(w =>{
            const word = w.replace(/[.,!?;:]/g, '');
            if(result[word]){
                result[word]++;
            }else{
                result[word] = 1;
            }
        })
         return Object.entries(result).sort((a, b)=>b[1] -a[1]).slice(0,3).map(([word,c])=>word);
      }

      getWords("I like coding. I like testing. I love debugging!");



      function findMissingNumbers(arr) {

        return arr;
      }



      function findMissingNumbers(arr) {
          let result =[]
          const min = Math.min(...arr);
            const max = Math.max(...arr);
        for(let i=min;i<=max;i++){
            if(!arr.includes(i)){
                result.push(i)
            }
        }
        return result;
      }


      findMissingNumbers([10, 1, 10, 1, 10, 1]);


      function tooMuchScreenTime(hours) {

        for (const h of hours) {
            if (h > 9) {
                return true;
            }
        }

        for (let i = 0; i <= hours.length - 3; i++) {
            const avg = (hours[i] + hours[i + 1] + hours[i + 2]) / 3;
        
            if (avg >= 8) {
                return true;
            }
        }
        const avg = hours.reduce((sum, h) => sum + h, 0) / 7;
        if(avg >=6){
            return true;
        }

        return false;
      }


      tooMuchScreenTime([1, 2, 3, 11, 1, 3, 4]);



      function reverseSentence(sentence) {
        let data  = sentence.trim().split(/\s+/);
        let aa =''
        for(let i=data.length-1;i>=0;i--){
            aa +=data[i]+' ';
        }
          return aa.trim()
      }

      reverseSentence("npm  install   apt    sudo");




      function arrayDiff(arr1, arr2) {
          let result =[]
        for(let i =0;i<arr1.length;i++){
         
                if(!arr2.includes(arr1[i])){
                    result.push(arr1[i])
                }

            }

           for(let j =0;j<arr2.length;j++){
         
                if(!arr1.includes(arr2[j])){
                    result.push(arr2[j])
                }

            }
        return result.sort();
      }


      arrayDiff(["apple", "banana"], ["apple", "banana", "cherry"])




      function generateSignature(name, title, company) {
       
        
        if(name[0].toLowerCase().charCodeAt(0) - 96 <10){
            return `>>${name}, ${title} at ${company}`
        }else if(name[0].toLowerCase().charCodeAt(0) - 96 <19){
            return `--${name}, ${title} at ${company}`
        }else{
            return `::${name}, ${title} at ${company}`
        }
      }


      generateSignature("Quinn Waverly", "Founder and CEO", "TechCo");




      function daysUntilWeekend(dateString) {

    
        return  new Date(dateString).getDay() === 0 || new Date(dateString).getDay() === 6 ?  "It's the weekend!"  : `${6 - new Date(dateString).getDay()} ${6 - new Date(dateString).getDay() === 1 ? 'day' : 'days'} until the weekend.`;
      }


      daysUntilWeekend("2025-11-16")

    //   new Intl.DateTimeFormat('en-US', {
    //     weekday: 'long'
    // }).format(date);



    function shiftArray(arr, n) {
        n = ((n % arr.length) + arr.length) % arr.length;
            return arr.slice(n).concat(arr.slice(0, n))
    
      }
      shiftArray([1, 2, 3], -1);






      function isMatch(fingerprintA, fingerprintB) {
          let difff =[];
          let ddd = fingerprintA.split('');
          let ddd2 = fingerprintB.split('');
        if(fingerprintA.length === fingerprintB.length){
           for (let i = 0; i < ddd.length; i++) {
               if(ddd[i] != ddd2[i]){
                   difff.push(ddd2[i]);
               }
               
           }
           return fingerprintA.length/10 >= difff.length ? true : false;
        }else{
            return false;
        }
    
      }


      isMatch("helloworld", "helloworld");




      function countRectangles(width, height) {

        return width*(width+1)*height*(height+1)/4;
      }


      countRectangles(1, 3);



      function gcd(x, y) {
        let dd = x%y

         while(dd != 0){
             let ddd = dd
           
           dd = y % dd;
           y = ddd;
       
         }

        return y;
      }


      gcd(4, 6)



      function convert(heading) {
       const head = /^ *(#{1,6}) +(.+)$/;
       if(head.test(heading)){
        let result = heading.match(/^ *(#{1,6}) +(.+)$/);
        return `<h${result[1].length}>${result[2]}</h${result[1].length}>`
       }else{
           return 'Invalid format';
       }
      
      }


      convert("# My level 1 heading");




      function oneHundred(chars) {
          let word =chars;
          console.log(word);
         for(let i=chars.length;i<=100;i+=chars.length){
            word += chars;
         }
         return word.slice(0,100);
      }


      oneHundred("One hundred ");




      function scaleRecipe(ingredients, scale) {
        let result = ingredients.map(ingredient => {
         let ing =  ingredient.split(" ");
         return `${Number(ing[0]) * scale} ${ing.slice(1).join(" ")}`;
            
        });

        return result;
      }


      scaleRecipe(["2 C Flour", "1.5 T Sugar"], 2);




      function lcm(a, b) {
        return Math.abs(a * b) / gcd(a, b);
      }


      function gcd(x, y) {
        let dd = x%y

         while(dd != 0){
             let ddd = dd
           
           dd = y % dd;
           y = ddd;
       
         }

        return y;
      }


 
      function longestWord(sentence) {
          let words = sentence.split(" ").map(w => w.replace(/[^a-zA-Z]/g, ""));
          let longest  = words[0];
          words.slice(1).forEach(w=>{
            if(w.length > longest.length){
                longest  = w
            }
        })
        return longest
      }


      longestWord("Hello coding challenge.")



      function detectAI(text) {
          const dashes = text.match(/-/g);
          const sss = text.match(/\([^)]*\)/g);
          const www = text.match(/[A-Za-z]{7,}/g);
          if(dashes && dashes.length >= 2){     
            return 'AI'
          }
        

          if(sss && sss.length >=2){
            return 'AI'
          }


          if(www && www.length >= 3){
            return 'AI'
          }

          return 'Human'
      }




      detectAI("The quick brown fox jumped over the lazy dog.")



      function getNextLocation(matrix) {
        let previous = [];
        let current = [];
        for(let i =0;i<matrix.length;i++){
            for (let j = 0; j< matrix[i].length; j++) {
                if (matrix[i][j] === 1) {
                    previous = [i, j];
                }
                
                if (matrix[i][j] === 2) {
                    current = [i, j];
                }
                
            }
        }
        let rowDirection = current[0] - previous[0];
        let colDirection = current[1] - previous[1];

        let nextRow = current[0] + rowDirection;
        let nextCol = current[1] + colDirection;


        if(nextRow < 0 || nextRow >= matrix.length){
            rowDirection *= -1;
            nextRow = current[0] + rowDirection;
        }

        if(nextCol < 0 || nextCol >= matrix[0].length){
            colDirection *= -1;
            nextCol = current[1] + colDirection;
        }


        return [nextRow, nextCol];
      }



      getNextLocation([[0,0,0,0], [0,0,0,0], [0,1,2,0], [0,0,0,0]]);





      function compare(word, guess) {
        let result = Array(guess.length).fill("0");
        let availableLetters = [...word];

        for(let i =0;i<word.length;i++){
            if(word[i] === guess[i]){
                result[i] ='2';
                availableLetters[i] = null;
            }
        }
        for(let i =0;i<guess.length;i++){
            if(result[i] !== '2'){
                const index = availableLetters.indexOf(guess[i]);
                if (index !== -1) {
                    result[i] = "1"; 
                    availableLetters.splice(index, 1); 
                  }
            }
        }
        return result.join("");
      }

      compare("APPLE", "POPPA");



      function calculateAge(birthday) {
        let  ddd = "2025-11-27";
        let referenceDate = new Date(ddd);
        let newd = new Date(birthday);
        let age = referenceDate.getFullYear() - newd.getFullYear();
        let mmm = referenceDate.getMonth() - newd.getMonth();
        console.log(mmm);
        if(mmm < 0){
            return age - 1;
        }
        return age;
      }



      calculateAge("2000-12-01")



      function isFizzBuzz(sequence) {
      
        for (let i = 0; i < sequence.length; i++) {
            let num = i + 1;
            let expected = num;
            if(num % 15 === 0){
                expected = "FizzBuzz";
            }else if(num % 3 === 0){
                expected = "Fizz"
            }else if(num % 5 === 0){
                expected = "Buzz"
            }
            if (sequence[i] !== expected) {
                return false;
            }
        }
        return true;
      }


      isFizzBuzz([1, 2, 3, 4]);



      function fizzBuzz(n) {
          let result =[];
        for(let i =1;i<=n;i++){
            if(i % 15 === 0){
                result.push('FizzBuzz');
            }else if(i % 3 === 0){
                result.push('Fizz');
            }else if(i % 5 === 0){
                result.push('Buzz');
            }else{
              
                result.push(i);
            }
        }
        return result;
      }



      fizzBuzz(20);

      function isValidMessage(message, validator) {
        const initials =  message.split(" ").map(w=>w.slice(0,1)).join("")

      
        return initials.toLowerCase() === validator.toLowerCase();
      }

      isValidMessage("The quick brown fox jumps over the lazy dog.", "TQBFJOTLD");





      function convertToKm(miles) {
        let miless  = 1.60934;
        return (miles*miless).toFixed(2) ;
      }

      convertToKm(21)


      function countCharacters(sentence) {
       
      const letters =    sentence.replace(/[^a-zA-Z]/g, "").toLowerCase().split("");


      const counts= {};


      letters.forEach(l=>{
          counts[l] = (counts[l] || 0)+1;
      });
      return Object.entries(counts).sort(([a],[b])=> a.localeCompare(b)).map(([l,c])=>
          `${l} ${c}`
      )
      }


      countCharacters("hello world");




let lap1 = 34
let lap2 = 33
let lap3 = 36
function calculateTips(){
    console.log(lap1 +  lap2 + lap3);
}

calculateTips();


let lapsCompleted = 0

// Create a function that increments the lapsCompleted variable with one
// Run it three times

function incLap(){
    for (let i = 0; i < 3; i++) {
        lapsCompleted = lapsCompleted + 1;
    }
}

incLap();
console.log(lapsCompleted);


let counte  = 0;

function increment(){
    counte += 1;
    document.getElementById("count").innerText = counte;
}
let saveEl = document.getElementById('save-el');
function save(){
    let varb = counte +' - ';
    saveEl.textContent += varb;
    document.getElementById("count").textContent = 0;
    counte = 0;
    console.log(counte);
}   

let userName = "test";
let message = "You have tree new notifications";
let messageToUser = message + ', ' + userName + '!';


let name ="Cornado";
let greeting ="Hi, my name is ";

let myGreeting = greeting + name;
console.log(myGreeting);



let welcomeEl = document.getElementById("welcome-el")

let name = "Per Harald Borgen"
let greeting = "Welcome back "

welcomeEl.innerText = greeting + name 



welcomeEl.innerText += '👋';


let firstName ='';
let lastName ='';
let fullName = firstName + ' '+ lastName;

console.log(fullName);


let name = "Linda"
let greeting = "Hi there"

function hello(){
    console.log(greeting +', ' + name +'!');
}


let myPoints = 3

function add3Points(){
    myPoints+=3;
}

function remove1Point(){
    myPoints -=1;
}

console.log(myPoints);



let num1 = 8
let num2 = 2
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2
let sum = document.getElementById("sum-el");



function add(){
    sum.textContent += num1 + num2;
}

function subtract(){
    sum.textContent += num1 - num2;
}

function divide(){
    sum.textContent += num1 / num2;
}
function multiply(){
    sum.textContent += num1 * num2;
}



function mostFrequent(arr) {
    const result = new Map(); 
    arr.forEach(a=>{
        result.set(a, (result.get(a) || 0) +1);
    })
    
    return [...result.entries()].reduce((max, current)=>
        current[1] > max[1] ? current : max
    )[0];
  }


  mostFrequent([true, false, "false", "true", false]);



  function convertToKgs(lbs) {
      let kg = lbs  * 0.453592;
      let messageP ='';
      let messageK ='';
      if(lbs  === 1){
        messageP = `${lbs} pound equals`;
      }else{
        messageP = `${lbs} pounds equals`;
      }
    
      if(kg.toFixed(2) === '1.00'){
        messageK = ` ${kg.toFixed(2)} kilogram.`;
      }else{
        messageK = ` ${kg.toFixed(2)} kilograms.`;
      }


    return messageP + messageK;
  }


  convertToKgs(2.20462);




  function compressString(sentence) {
   let arr =  sentence.split(' ');
    let result = [];
    let count = 1;
    for(let i = 1;i<arr.length;i++){
            if(arr[i] === arr[i-1]){
                count++;
            }else{
                result.push([arr[i-1],count]) 
                count = 1;
            }
           
    }
    result.push([arr[arr.length-1],count]) 
    return result.map(([word,count])=>{
       if(count >1){
        return `${word}(${count})`
       }else{
       return  `${word}`
       }
    }).join(' ');
  }
  compressString("I have have have apples")



  compressString("yes yes yes please");