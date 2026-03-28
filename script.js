const resimKutusu = document.querySelector("#resim-dongu-kutusu")
const resimKutucuklari = document.querySelector("#resim-kutucuklari")
const btnIleri = document.querySelector("#btn-sag")
const btnGeri = document.querySelector("#btn-sol")
const cubuk = document.querySelector("#cubuk-ici")

const arrResimler = resimKutusu.querySelectorAll("img")

let resimDonguMs = 5000


//*************** function çalıştırma ********************/
let arrMiniResimler = miniResimKutucuklarıOlustur(arrResimler,resimKutucuklari)
let resimDongusu = resimDongusuOlustur(arrResimler,arrMiniResimler,resimDonguMs,0)
        

//***************** Function lar ***********************/

function miniResimKutucuklarıOlustur(resimArr,klonlanicakyer){
    resimArr.forEach((veri,sayi)=>{
        let resim = veri.cloneNode(true)
        klonlanicakyer.appendChild(resim)
        resim.id = `mini-resim${sayi}`
    })
    return klonlanicakyer.querySelectorAll("img")
}

function resimDongusuOlustur(resimArr,miniResimArr,sure,baslangicDeger){
    let i = baslangicDeger;
    resimArr.forEach(resim => resim.style.display = "none")
    miniResimArr.forEach(resim => resim.style.border = "none")

    if(i >= resimArr.length){
            i = 0;
    }else if(i < 0){
        i = resimArr.length -1
    }

    resimArr[i].style.display = "block";
    miniResimArr[i].style.border = "2px solid black"
    yukleniyor(cubuk,sure)
    let intervalId = setInterval(()=>{
        resimArr[i].style.display = "none";
        miniResimArr[i].style.border = "none"
        i++

        if(i >= resimArr.length){
            i = 0;
        }
        resimArr[i].style.display = "block";
        miniResimArr[i].style.border = "2px solid black"
        yukleniyor(cubuk,sure)
    },sure)

    return{
        donguyuDurdur: ()=> clearInterval(intervalId),
        getIndexI: ()=> i,
        setIndexI: (yeniIndex)=> i = yeniIndex,
        getResimLength: ()=> resimArr.length,
        yeniDonguOlustur: (baslangicIndex)=>{
            clearInterval(intervalId)
            let yeniDongu = resimDongusuOlustur(arrResimler,arrMiniResimler,resimDonguMs,baslangicIndex)
            resimDongusu = yeniDongu
        }
    }
}


function resimIleri(){
    let ileri = resimDongusu.getIndexI() +1
    resimDongusu.yeniDonguOlustur(ileri)
}
function resimGeri(){
    let geri = resimDongusu.getIndexI() -1
    resimDongusu.yeniDonguOlustur(geri)
}
function resimDegistir(tıklanan){
    resimDongusu.yeniDonguOlustur(tıklanan.id[tıklanan.id.length -1])
}


function yukleniyor(yuklemeCubugu,sure){
    const baslangicZamani = Date.now()
    
    function animasyon(){
        const gecenSure = Date.now() - baslangicZamani;
        const oran = Math.min(gecenSure / sure, 1);

        yuklemeCubugu.style.width = (oran * 100) + "%";
        
        if(oran < 1){
            requestAnimationFrame(animasyon)
        }
    }
    
    yuklemeCubugu.style.width = "0%"
    requestAnimationFrame(animasyon)
    
}

//************* Dinleyiciler ***********************/
arrMiniResimler.forEach(resim=>{
    resim.addEventListener("click", tıklanan=>resimDegistir(tıklanan.target))
})
btnIleri.addEventListener("click",resimIleri)
btnGeri.addEventListener("click", resimGeri)