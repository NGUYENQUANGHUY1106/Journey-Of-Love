const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const imageFirstSong = $('.left-song .image img');
const nameFirstSong = $('.left-song .info-song-now .name-song');
const authorFirstSong = $('.left-song .info-song-now .author');
const audio = $('#audio');
const firstTime = $('.first-time');
const timeend = $('.time-end');
const btn_toggle = $('.btn-toggle');
const input_range_song = $('.input-range');
const btn_Random = $('.btn-random');
const btn_Repeat = $('.btn-repeat')
const  btn_prev = $('.btn-prev');
const btn_next = $('.btn-next');
const range_volume =  $('.range-volume');

const app = {

    currentIndex : 0,
    isPlay : false ,
    isRandom : false,
    isRepeat : false ,
    songs :
    [
      {
        nameSong : 'Có chắc yêu là đây',
        authorSong : 'Sơn Tùng MTP',
        audioSong : './audio/SƠN TÙNG M-TP  CÓ CHẮC YÊU LÀ ĐÂY  OFFICIAL MUSIC VIDEO.mp3',
        imageSong : './img/yeubem.jpg'
      },

      {
        nameSong : 'Em gái mưa',
        authorSong : 'Hương Tràm',
        audioSong : './audio/Hương Tràm - Em Gái Mưa (Official MV).mp3',
        imageSong : './img/1.jpg'
      },
      {
        nameSong : 'Nơi này có anh',
        authorSong : 'Sơn Tùng MTP',
        audioSong : './audio/NƠI NÀY CÓ ANH  OFFICIAL MUSIC VIDEO  SƠN TÙNG M-TP.mp3',
        imageSong : './img/ff0d244d9020187e41312.jpg'
      },
      {
        nameSong : 'Yêu 5',
        authorSong : 'Rhymastic',
        audioSong : './audio/YÊU 5 - Rhymastic  LYRICS VIDEO.mp3',
        imageSong : './img/3.jpg'
      },
      {
        nameSong : 'Hơn cả yêu',
        authorSong : 'Đức Phúc',
        audioSong : './audio/HƠN CẢ YÊU - ĐỨC PHÚC  OFFICIAL MUSIC VIDEO.mp3',
        imageSong : './img/6ffa83b835d5bd8be4c47.jpg'
      },
      {
        nameSong : 'Sau tất cả ',
        authorSong : 'ERIK',
        audioSong : './audio/ERIK - SAU TẤT CẢ (Official Audio).mp3',
        imageSong : './img/7e8ab20d06608e3ed7711.jpg'
      },
      {
        nameSong : 'Tháng năm',
        authorSong : 'SOOBIN HOÀNG SƠN',
        audioSong : './audio/SOOBIN - THÁNG NĂM (Official Music Video).mp3',
        imageSong : './img/f2ccf0f3449eccc0958f5.jpg'
      },


    ],

    renderFirstSong : function()
    {
       const song = this.songs[this.currentIndex];
       imageFirstSong.src = song.imageSong;
       nameFirstSong.innerHTML = song.nameSong;
       authorFirstSong.innerHTML = song.authorSong;
       audio.src = song.audioSong;

       const audioTemp = new Audio(song.audioSong);
       audioTemp.addEventListener("loadedmetadata", () => {
        
      
           const minutes = Math.floor(audioTemp.duration / 60);
           const seconds = Math.floor(audioTemp.duration % 60)
             .toString()
             .padStart(2, "0");
           timeend.textContent = `${minutes}:${seconds}`;
         }
        
       )

    },
    renderListSong : function ()
    {
        const time = $('.time');
        var listSong = $('.list-song');
        
        var html = this.songs.map((value,index) =>
        {
            
            return `
            <div class="song">
                <div class="image-song">
                    <img src=${value.imageSong} alt="">
                </div>
                <div class="info-song">
                    <h4 class="name-song-list">${value.nameSong}</h4>
                     <p class="author">${value.authorSong}</p>
                </div>
             
            </div>
            `
        }).join("")
        listSong.innerHTML = html;
        
    },

    handleEvents : function ()
    {
        
     // xử lý đĩa quay
     const cdThumbAnimate = imageFirstSong.animate([{ transform: "rotate(360deg)" }], {
        duration: 10000, //10s
        iterations: Infinity,
      });
      cdThumbAnimate.pause();

     // phát nhạc tắt nhạc
      const  _this = this ;
     (
        btn_toggle.onclick = function ()
        {
          _this.isPlay = !_this.isPlay;
          if(_this.isPlay)
          {
              btn_toggle.classList.add("playing");
              audio.play();
              cdThumbAnimate.play();
          }
          else
          {
              btn_toggle.classList.remove("playing");
              audio.pause();
              cdThumbAnimate.pause();

          }
          
        }
     ) 
     // dịch chuyển theo nhạc 
     
      audio.ontimeupdate = function ()
      {
        // console.log(audio.currentTime);
        if(audio.duration)
        {
           const currentTime  = Math.floor(audio.currentTime);
           const minutes = Math.floor(currentTime / 60) ;
           const seconds = Math.floor (currentTime %60).toString().padStart(2,"0");
           
           const progressCurrent = Math.floor((audio.currentTime / audio.duration) *100) ;
          //  console.log(progressCurrent);

           firstTime.textContent = `${minutes}:${seconds}`;
           input_range_song.value = progressCurrent;
          

        }
      }
     // tua bài hát 
     input_range_song.addEventListener("input", function (e) {
      const seekTime = (audio.duration / 100) * e.target.value;
      audio.currentTime = seekTime;
    });
     // khi bài hát kết thúc 
     audio.onended = function ()
     {
      if(_this.isRepeat)
      {
        audio.play();
      }
      else
      {
        btn_next.click();
      }
     }
     // chuyển qua bài hát mới 

    //  random bài hát 
    btn_Random.onclick = function ()
    {
      _this.isRandom = !_this.isRandom;
      console.log(_this.isRandom);
      btn_Random.classList.toggle('active', _this.isRandom);
    }
    // lặp lại bài hát 
    btn_Repeat.onclick = function ()
    {
       _this.isRepeat = !_this.isRepeat ;
       btn_Repeat.classList.toggle('active',_this.isRepeat)
    }
    // next qua bài hát mới 
    btn_next.onclick = function ()
    {
     
      if(_this.isRandom)
      {
        _this.randomSong()
      }
      else
      {
        _this.nextSong();
      }
      audio.play();
      btn_toggle.classList.add("playing");
      cdThumbAnimate.play();

    }
    btn_prev.onclick = function ()
    {
      if(_this.isRandom)
      {
        _this.randomSong();
      }
      else
      {
        _this.prevSong()
      }
      audio.play();
      btn_toggle.classList.add("playing");
      cdThumbAnimate.play();
    }
    // âm thanh bài hát 
    range_volume.onchange = function(e)
    {
      console.log(e.target.value);
      audio.volume = e.target.value /100;
    }
    },
    definePropertyIndex : function()
    {
        Object.defineProperty(this, 'currentSong',
        {
            get : function ()
            {
                return this.songs[this.currentIndex];
            }
        })
    },
    randomSong : function()
    {
     let newIndex ;
     do
     {
      newIndex = Math.floor(Math.random() * this.songs.length);
     }
     while (newIndex === this.currentIndex)
     {
        this.currentIndex = newIndex;
        this.renderFirstSong();
        this.renderListSong();
     }
    },

    nextSong : function ()
    {
      this.currentIndex ++ ;
      if(this.currentIndex >= this.songs.length)
      {
        this.currentIndex = 0 ;
      }
      this.renderFirstSong();
      this.renderListSong();
    },
    prevSong : function()
    {
      this.currentIndex -- ;
      if(this.currentIndex < 0)
      {
        this.currentIndex = this.songs.length -1 ;
      }
      this.renderFirstSong();
      this.renderListSong();
    },

     

   

    start : function()
    {
       this.renderFirstSong();
       this.renderListSong();
       this.handleEvents();
    }
}

app.start();