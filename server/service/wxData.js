
module.exports = app => ({
	/**
	 * 新增微信用户
	 * @param options
	 * @returns {Promise<void>}
	 */
	async createWSUser(nickname, openid, sex, city) {
		const {$model} = app;
		await $model.wxData.create({
			nickname: nickname,
			openid: openid,
			sex: sex,
			city: city
		});
		const query = {openid: {$in: openid}};
		return $model.user.findOne(query).exec();
	},
	// // 关键字模糊查询
	// async getUserByKeyWords(keywords){
	// 	const {$model} = app;
	// 	return  await $model.user.find(
	// 		{
	// 			$or : [ //多条件，数组
	// 				{name : {$regex : keywords}},
	// 				{username : {$regex : keywords}},
	// 				{email : {$regex : keywords}}
	// 			]
	// 		},
	// 		{
	// 			password: 0
	// 		},
	// 		{
	// 			sort : { _id : -1 },
	// 			limit : 20
	// 		}
	// 	)
	// }
});
