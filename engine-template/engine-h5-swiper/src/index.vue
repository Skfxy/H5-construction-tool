<template>
  <div class="engine-template-wrapper hidden" style="height:100%; width:100%;">
    <!--swiper-->
    <div class="swiper-container" style="height:100%; width:100%;">
      <div class="swiper-wrapper" style="height:100%; width:100%;">
        <div class="swiper-slide flat relative hidden" style="height:100%; width:100%;"  v-for="(page, i) in pageData.pages" :key="i"
             :style="getCommonStyle(page.commonStyle)">
          <!--页面内容区域-->
          <!-- <div class="quark-page-wrapper"
               :style="getCommonStyle({...page.commonStyle, top: pageTop, height: pageData.height, width: pageData.width, position: 'relative'}, scalingRatio)"> -->
          <div class="quark-page-wrapper" 
               :style="getCommonStyle({...page.commonStyle, top: pageTop, height: '100%', width: '100%', position: 'relative'}, scalingRatio)"></div>
            <componentsTemplate
                    v-for="(item, index) in page.elements"
                    :key="index"
                    :loaded="item._loaded"
                    @handleElementClick="handleElementClick"
                    :element="item"
                    :style="getCommonStyle(item.commonStyle, scalingRatio)">
            </componentsTemplate>
          </div>
        </div>
      </div>
      <div class="swiper-pagination"></div><!--分页器。如果放置在swiper-container外面，需要自定义样式。-->
    </div>
  </div>
</template>

<script>
	import editorProjectConfig from '@client/pages/editor/DataModel'
	import componentsTemplate from './components-template'
	import $config from '@client/config'
  // import httpServer from '@client/service/httpServer'
  // import { getMyImages } from '@/api'
	export default {
		name: 'engineH5Swiper',
		components: {
			componentsTemplate
		},
		data() {
			return {
				getCommonStyle: editorProjectConfig.getCommonStyle,
				scalingRatio: 1,
				pageData: {
					pages: []
				},
				pageTop: 0,
				activeIndex: 0,
			}
		},
		created() {
			let pageData = window._pageData;
			this.scalingRatio = document.body.clientWidth / $config.canvasH5Width;
			this.pageTop = (document.documentElement.clientHeight - pageData.height * this.scalingRatio) / 2
			this.pageTop = Math.max(this.pageTop, 0);

			// 将组件加个状态标识
			pageData.pages.forEach((page, index) => {
				page.elements.forEach(e => {
					e._loaded = (index === 0);
        })
      })
      this.pageData = pageData;
		},
		mounted() {
			let that =this;
			// 判断翻页类型
			var direction = this.pageData.flipType === 0 ? 'vertical' : 'horizontal'
			var showSlideNumber = !!this.pageData.slideNumber
			new window.Swiper('.swiper-container', {
				direction: direction,
				loop: false,
				pagination: showSlideNumber ? { el: '.swiper-pagination'} : {},
				scrollbar: {
					el: '.swiper-scrollbar',
				},
				on:{
					slideChange: function(){
						that.onSwipe(this.activeIndex);
					},
				},
			});
      let data = {
        nickname: '1',
        openid: '1',
        sex: 1,
        city: 'cn'
      }
			// 调用后端接口获取签名参数
      // this.fetchWxConfig(data);
      // wx.config({
      //   debug: true, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
      //   appId: 'wx7e5ec33321ec80b6', // 必填，公众号的唯一标识
      //   timestamp: '', // 必填，生成签名的时间戳
      //   nonceStr: '', // 必填，生成签名的随机串
      //   signature: '',// 必填，签名
      //   jsApiList: ['onMenuShareTimeline', 'onMenuShareAppMessage'] // 必填，需要使用的JS接口列表
      // });
			// // 配置成功回调（ready 事件）
      // wx.ready(() => {
      //   // 在这里调用 JS - SDK 接口，例如分享功能
      //   this.initWxShare();
      // });

		},
		methods: {
			onSwipe(index) {
				this.activeIndex = index;
				this.pageData.pages[this.activeIndex].elements.forEach(e => {
					e._loaded = true;
        })
			},
		  // fetchWxConfig(url) {
      //   getMyImages().then(res => {
			// 		console.log('获取我的图片成功', res);
			// 	})
        // this.$API.getWxConfig(url).then(res => {
        //   console.log('获取微信配置成功', res);
        // }).catch(() => {
        //   console.log('获取微信配置失败');
        // })
				// this.$API.getWxConfig(url).then(res => {
				//   // 配置微信 JS - SDK
        //   wx.config({
        //     // debug: process.env.NODE_ENV === 'development', // 开发环境开启调试
				//   	debug: true,
        //     appId: res.appId,
        //     timestamp: res.timestamp,
        //     nonceStr:	 res.nonceStr,
        //     signature: res.signature,
        //     jsApiList: ['onMenuShareTimeline', 'onMenuShareAppMessage'] // 按需填写所需 JS 接口
        //   });
          
        //   // 配置成功回调（ready 事件）
        //   wx.ready(() => {
        //     // 在这里调用 JS - SDK 接口，例如分享功能
        //     this.initWxShare();
        //   });
				// }).catch(() => {
				// 	console.log('获取微信配置失败');
				// })
      // }
    }
	}
</script>

<style scoped>
  .engine-template-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
  }


  .relative {
    position: relative;
  }
  .hidden {
    overflow: hidden;
  }
</style>
