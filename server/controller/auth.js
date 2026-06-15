module.exports = app => ({
	/**
	 * 登录
	 * @returns {Promise<void>}
	 */
	async login() {
		const { ctx, $service, $helper } = app;
		const { username, password } = ctx.request.body
		// 验证是否存在
		let user = await $service.user.getUsersByUsername(username);
		if (!user) {
			$helper.returnBody(false, {}, "用户不存在！");
			return;
		}
		// 校验密码
		const userCurrentPass = await $service.user.getUsersPasswordByUsername(username);
		const verifyPass = await $helper.checkPassword(password, userCurrentPass.password)
		if (!verifyPass) {
			$helper.returnBody(false, '', "密码错误，请重试！");
			return;
		}

		user = user.toObject();
		let userDataStr = JSON.parse(JSON.stringify(user));
		// 生成token
		let token = await $helper.createToken(userDataStr);
		// let wechat = ctx.wechat;
		// let wechattoken = await ctx.getAccessToken();
		$helper.returnBody(true, {access_token: token, userInfo: user}, "登录成功!")
	},

	/**
	 * 注册
	 * @returns {Promise<void>}
	 */
	async register() {
		const { ctx, $service, $helper } = app;
		const { username, password, email } = ctx.request.body

		// 密码长度拦截
		if (!password) {
			$helper.returnBody(false, {}, "密码不能为空!")
			return;
		}else if(password.length < 6){
			$helper.returnBody(false, {}, "密码长度不能少于6位!")
			return;
		}else if(password.length > 16){
			$helper.returnBody(false, {}, "密码长度不能超过16位!")
			return;
		}

		// 验证是否已注册
		const users = await $service.user.getUsersByQuery({ $or: [
				{ username },
				{ email },
			] });

		if (users.length > 0) {
			$helper.returnBody(false, {}, "用户名或邮箱已被注册!")
			return;
		}

		let pass = await $helper.createPassword(password.toString())
		let userData = await $service.user.createUser(username, pass, email);
		userData = userData.toObject();
		let userDataStr = JSON.parse(JSON.stringify(userData));
		// 生成token
		let token =await $helper.createToken(userDataStr);
		$helper.returnBody(true, {access_token: token, userInfo: userData}, "注册成功!")
	},
	/**
	 * 微信asstoken
	 * @returns {Promise<void>}
	 */
	async getWxConfig() {
		const { ctx, $service, $helper } = app;
		const { nickname, openid, sex, city } = ctx.request.body

		let userData = await $service.wxData.createWSUser(nickname, openid, sex, city);

		// // 微信公众平台配置
    // const APP_ID = 'your_app_id';
    // const APP_SECRET = 'your_app_secret';

		// // 获取access_token（需要缓存，避免频繁调用）
    // let accessToken = null;
    // let accessTokenExpires = 0;
		
    // async function getAccessToken() {
    //   if (accessToken && Date.now() < accessTokenExpires) {
    //     return accessToken;
    //   }
    //   const res = await axios.get(`https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${APP_ID}&secret=${APP_SECRET}`);
    //   accessToken = res.data.access_token;
    //   accessTokenExpires = Date.now() + (res.data.expires_in - 300) * 1000; // 提前5分钟过期
    //   return accessToken;
    // }

		// // 获取jsapi_ticket（需要缓存）
    // let jsapiTicket = null;
    // let jsapiTicketExpires = 0;
    
    // async function getJsapiTicket() {
    //   if (jsapiTicket && Date.now() < jsapiTicketExpires) {
    //     return jsapiTicket;
    //   }
    //   const token = await getAccessToken();
    //   const res = await axios.get(`https://api.weixin.qq.com/cgi-bin/ticket/getticket?access_token=${token}&type=jsapi`);
    //   jsapiTicket = res.data.ticket;
    //   jsapiTicketExpires = Date.now() + (res.data.expires_in - 300) * 1000;
    //   return jsapiTicket;
    // }

		$helper.returnBody(true, {userInfo: userData}, "获取成功!")
	},
})
