<template>
  <el-dialog
          class="components-image-libs-wrapper"
          title="我的图片"
          :visible.sync="dialogVisible"
          width="600px">
    <div class="components-image-libs">
      <div class="image-lib-side-bar">

      </div>
      <div class="image-lib-inner">
        <div class="image-lib-btn">
          <el-upload
            action="https://jsonplaceholder.typicode.com/posts/"
            :before-upload="beforeUpload"
            accept="jpg,png,gif"
            :show-file-list="false"
					>
            <el-button size="small" type="primary">点击上传</el-button>
            <span slot="tip" class="el-upload__tip marginL20">只能上传jpg/png/gif文件，且不超过3M</span>
          </el-upload>
        </div>
        <el-scrollbar class="image-list-wrapper scroll-wrapper" v-if="imageList.length">
          <!-- <div class="image-item" v-for="(item, index) in imageList" :key="index" @click="handleImageClick(item.url)">
            <img :src="item.url" alt="">
          </div> -->
          <div v-for="(item, index) in imageList" :key="index" class="image-block">
            <div @click="handleImageClick(item.url)" class="image-item">
              <img :src="item.url" alt="">
            </div>
            <div class="image-span">
              <!-- <el-input
                :value="urlHeader + item.url"
                readonly>
              </el-input> -->
              <el-button type="info" @click="doCopy(item.url)">复制链接</el-button>
            </div>
          </div>
          
        </el-scrollbar>
        <div class="padding60 text-center gray" v-else>暂无数据</div>
      </div>
    </div>
  </el-dialog>
</template>

<script>
	import $bus from '@client/eventBus'

	export default {
		name: "image-libs",
		data() {
			return {
				dialogVisible: false,
				uploading: false,
				hasLoadData: false,
				imageList: [],
				selectId: '',
        urlHeader: window.location.protocol + '//' + window.location.host,
				imageInfo: {
          width: 0,
          height: 0,
          size: 0
        },
			}
		},
		created() {
			$bus.$on('show-select-image', selectId => {
				this.dialogVisible = true;
				this.selectId = selectId;
			})
		},
		watch: {
			dialogVisible(val) {
				if (val && !this.uploading) {
					this.getMyImages()
				}
			}
		},
		methods: {
			asyncImgChecked(file) {
        // 创建图片对象读取尺寸，后续适配长页图片的时候需要使用
        return new Promise((resolve, reject) => {
          let reader = new FileReader();
					reader.readAsDataURL(file);
          reader.onload = (e) => {
            let img = new Image();
            img.onload = () => {
              this.imageInfo.width = img.width;
              this.imageInfo.height = img.height;
              this.imageUrl = e.target.result;
              resolve(true); // 继续上传
            };
            // img.onerror = () => {
            //   ElMessage.error('无法读取图片尺寸');
            //   reject(false); // 阻止上传
            // };
            // img.src = e.target.result;
          };
          reader.onerror = () => {
            ElMessage.error('文件读取失败');
            reject(false);
          };
        });
      },
			beforeUpload(file) {
				if (file.size > 10 * 1024 * 1024) {
					this.$message.error('文件不能超过10M！')
					return;
				}
				let temp1 = file.name.split('.')
				let temp = temp1[temp1.length - 1]
				if (!['jpg', 'png', 'gif', 'JPG', 'PNG', 'GIF'].includes(temp)) {
					this.$message.error('请上传jpg/png/gif文件')
					return false;
				}
			  this.asyncImgChecked(file).then(data => {
          if (data) {
						console.log(this.imageInfo);
          } else {
						console.log('上传被阻止');
            // this.fileList = []
          }
        });
				this.uploadPsd(file);
				return false;
			},
			uploadPsd(file) {
				let params = new FormData()
				params.append('file', file);
				this.uploading = true;
				this.$API.uploadImage(params).then(res => {
					this.uploading = false;
					this.imageList.splice(0, 0, res.body)
				}).catch(() => {
					this.uploading = true;
				})
			},
			getMyImages() {
				this.hasLoadData = true;
				this.$API.getMyImages().then(res => {
					this.imageList = res.body || [];
				})
			},
			/**
			 * 点击图片
			 * @param url
			 */
			handleImageClick(url) {
				$bus.$emit('select-image', this.selectId, url)
				this.dialogVisible = false;
			},
      doCopy(url) {
        let urlLink = this.urlHeader + url;
				this.$copyText(urlLink).then(() => {
					this.$message.success('已复制')
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.image-list-wrapper{
  height: 400px;
  padding-top: 20px;
  display: flex;
  .image-block{
    display: flex;
    float: left;
    flex-direction: column;
    align-items:center;
    margin-bottom: 20px;
    .image-span{
      width: 120px;
      margin-top: 5px;
      display: inline-block;
    }
    .image-item{
      width: 120px;
      height: 120px;
      background: #eee 50%/contain no-repeat;
      cursor: pointer;
      // justify-content:center;
      // align-items:center;
      // display: inline-block;
      transition: all 0.28s;
      margin: 5px;
      &:hover{
        box-shadow: 0 0 16px 0 rgba(0,0,0,.16);
        transform: translate3d(0,-2px,0);
      }
      img{
        // display: inline-block;
        max-width: 100%;
        max-height: 100%;
      }
    }
  }
  
}
// .image-item{
//       width: 120px;
//       height: 120px;
//       float: left;
//       background: #eee 50%/contain no-repeat;
//       cursor: pointer;
//       justify-content:center;
//       align-items:center;
//       display: flex;
//       transition: all 0.28s;
//       margin: 5px;
//       &:hover{
//         box-shadow: 0 0 16px 0 rgba(0,0,0,.16);
//         transform: translate3d(0,-2px,0);
//       }
//       img{
//         display: inline-block;
//         max-width: 100%;
//         max-height: 100%;
//       }
//     }
</style>
<style lang="scss">
  .components-image-libs-wrapper{
    .el-dialog__body{
      padding: 0 20px 20px;
    }
  }
</style>
