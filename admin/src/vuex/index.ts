import { createStore } from 'vuex';
import { TagMoudel } from '../class/TagMoudel';

const store = createStore({
    //状态变量
    state () {
      return {
        TagArrs: [] as TagMoudel[],
        Token: localStorage['token'],
        NickName: localStorage['nickName']
      }
    },
    //方法
    mutations: {
      //添加选项卡
      addTag(state:any, tag:TagMoudel){
        if((state.TagArrs as TagMoudel[]).filter(item => item.index.indexOf(tag.index) > -1).length == 0){
          state.TagArrs.push(tag)
        }
      },
      settingNickName (state: any, NickName: any) {
        state.nickName = NickName
      },
      settingToken (state: any, Token: any) {
        state.token = Token
      }
    }
  })

  export default store