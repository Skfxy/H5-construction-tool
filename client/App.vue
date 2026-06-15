<template>
  <div id="app">
    <router-view/>
  </div>
</template>
<script>
	export default {
    mounted() {
      // 监听全局事件
      console.log('App mounted111111');
    },
	}
</script>
<style lang="scss">
html,body{
  position: relative;
  height: 100%;
}
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  position: relative;
  height: 100%;
  overflow: hidden;
}

</style>
