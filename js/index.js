data={
	"time": 1757860788888,
	"logs": [{
		"type": "round",
		"round": 1,
		"honnba": 0,
		"kyoutaku": 0
	}, {
		"type": "reach",
		"player": 1
	}, {
		"type": "tsumo",
		"score": {
			"1": -4000,
			"2": 8000,
			"3": -2000,
			"4": -2000
		}
	}, {
		"type": "agari_kyoutaku",
		"player": 2,
		"score": 1000
	}, {
		"type": "round",
		"round": 2,
		"honnba": 0,
		"kyoutaku": 0
	}, {
		"type": "reach",
		"player": 1
	}, {
		"type": "reach",
		"player": 4
	}, {
		"type": "ron",
		"score": {
			"1": 8000,
			"4": -8000
		}
	}, {
		"type": "agari_kyoutaku",
		"player": 1,
		"score": 2000
	}, {
		"type": "round",
		"round": 3,
		"honnba": 0,
		"kyoutaku": 0
	}, {
		"type": "howannpai_ryuukyoku",
		"score": {
			"1": 1500,
			"2": 1500,
			"3": -1500,
			"4": -1500
		}
	}, {
		"type": "round",
		"round": 4,
		"honnba": 1,
		"kyoutaku": 0
	}, {
		"type": "howannpai_ryuukyoku",
		"score": {
			"1": 0,
			"2": 0,
			"3": 0,
			"4": 0
		}
	}, {
		"type": "ryuumann",
		"score": {
			"2": -4000
		}
	}, {
		"type": "round",
		"round": 5,
		"honnba": 2,
		"kyoutaku": 0
	}, {
		"type": "howannpai_ryuukyoku",
		"score": {
			"1": 0,
			"2": 0,
			"3": 0,
			"4": 0
		}
	}, {
		"type": "round",
		"round": 6,
		"honnba": 3,
		"kyoutaku": 0
	}, {
		"type": "howannpai_ryuukyoku",
		"score": {
			"1": 0,
			"2": 0,
			"3": 0,
			"4": 0
		}
	}, {
		"type": "round",
		"round": 7,
		"honnba": 4,
		"kyoutaku": 0
	}, {
		"type": "howannpai_ryuukyoku",
		"score": {
			"1": 0,
			"2": 0,
			"3": 0,
			"4": 0
		}
	}, {
		"type": "round",
		"round": 8,
		"honnba": 5,
		"kyoutaku": 0
	}, {
		"type": "chuuto_ryuukyoku"
	}, {
		"type": "round",
		"round": 8,
		"honnba": 6,
		"kyoutaku": 0
	}, {
		"type": "howannpai_ryuukyoku",
		"score": {
			"1": 0,
			"2": 0,
			"3": 0,
			"4": 0
		}
	}, {
		"type": "round",
		"round": 9,
		"honnba": 7,
		"kyoutaku": 0
	}, {
		"type": "player_info",
		"player": [{
			"id": 1,
			"name": "A",
			"score": 28500,
			"rank": 2,
			"point": 85
		}, {
			"id": 2,
			"name": "B",
			"score": 43500,
			"rank": 1,
			"point": 635
		}, {
			"id": 3,
			"name": "C",
			"score": 19500,
			"rank": 3,
			"point": -205
		}, {
			"id": 4,
			"name": "DD",
			"score": 8500,
			"rank": 4,
			"point": -515
		}]
	}]
}
//player_name=['','Araki','Bukeai','Cyrold','Dawn']
player_name=['','未命名','未命名','未命名','未命名']

const ul=document.querySelector(".data>ul")
const pld=['1','2','3','4']

function round_text(round,honnba){
	if(round==9)return '完了'
	let return_str='东'
	if(round>4) return_str='南'
	return_str+=' '+((round-1)%4+1)+' 局 '+honnba+' 本场'
	return return_str
}
function render(){
	ul.innerHTML=''
	data.logs.forEach((log,index)=>{
		let new_log=document.createElement('li')
		let temp_html=''
		switch (log.type){
			case "round":
				new_log.innerHTML=`<div class="round">
						<p class='datahead'>◆ 下一局（${round_text(log.round,log.honnba)}）</p>
					</div>`;
				break;
			case "reach":
				new_log.innerHTML=`<div class="reach">
						<p class='datahead'>立直</p>
						<p><span>${player_name[log.player]}</span> 立直</p>
					</div>`;
				break;
			case "ron":
				temp_html=`<div class="ron">
						<p class='datahead'>荣和</p><p>
						`;
				for(let key in log.score){
					temp_html+=`<span>${player_name[parseInt(key)]}</span> <span>${log.score[key]}</span>&nbsp;`;
				}
				temp_html+=`
					</p></div>`;
				new_log.innerHTML=temp_html
				break;
			case "tsumo":
				temp_html=`<div class="tsumo">
					<p class='datahead'>自摸</p><p>
					`;
				for(let key in log.score){
					temp_html+=`<span>${player_name[parseInt(key)]}</span> <span>${log.score[key]}</span>&nbsp;`;
				}
				temp_html+=`
					</p></div>`;
				new_log.innerHTML=temp_html
				break;
			case 'agari_kyoutaku':
				new_log.innerHTML=`<div class="agari_kyoutaku sub">
						<p class='datahead'>和牌供托获得</p>
						<p><span>${player_name[log.player]}</span> <span>${log.score}</span></p>
					</div>`;
				break;
			case 'howannpai_ryuukyoku':
				temp_html=`<div class="ryuukyoku">
						<p class='datahead'>流局</p>
						<p>
					`;
				for(let key in log.score){
					temp_html+=`<span>${player_name[parseInt(key)]}</span> <span>${log.score[key]}</span>&nbsp;`;
				}
				temp_html+=`
					</p></div>`;
				new_log.innerHTML=temp_html
				break;
			case 'ryuumann':
				temp_html=`<div class="ryuumann">
						<p class='datahead'>流局满贯</p>
						<p>
					`;
				for(let key in log.score){
					temp_html+=`<span>${player_name[parseInt(key)]}</span> <span>${log.score[key]}</span>&nbsp;`;
				}
				temp_html+=`
					</p></div>`;
				new_log.innerHTML=temp_html
				break;
			case 'chuuto_ryuukyoku':
				new_log.innerHTML=`<div class="chuuto">
						<p class='datahead'>◆ 途中流局</p>
					</div>`;
				break;
			default:
				break;
		}
		ul.appendChild(new_log)
	})
	for(let i=0;i<4;i++){
		document.querySelectorAll('.namesetdiv button p')[i].innerHTML=player_name[i+1]
	}
}
render()

function rename(n){
	player_name[n]=window.prompt('请输入选手'+n+"的名字:",player_name[n])
	render()
}
function wap(n){
	if(n==0){
		document.querySelector('.kuroi').style.display='none'
		document.querySelector('.namesetdiv').style.display='none'
		
	}else if(n==1){
		document.querySelector('.kuroi').style.display='block'
		
		document.querySelector('.namesetdiv').style.display='block'
	}
}
wap(0)