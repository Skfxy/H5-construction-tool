<!--test.vue-->
<template>
  <div class="qk-image">
    <img :src="imageSrc" alt="">
  </div>
</template>

<script>
	export default {
		name: 'QkImage', // 这个名字很重要，它就是未来的标签名<qk-text></qk-text>
		props: {
			imageSrc: {
				type: String,
        default: 'https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61ec9facb4d5634970a304eecd2'
      }
		}
	}
</script>

<style lang="scss" scoped>
  .qk-image{
    width: 100%;
    height: 100%;
  }
  img{
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
