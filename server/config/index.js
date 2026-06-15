module.exports = {
	port: 4000,
	mongodb: {
		// url: 'mongodb://admin:govestequark@8.137.117.169:27017/admin',
		url: 'mongodb://localhost:27017/quark',
		options: {}
	},
	middleware:['handlerError'],
	jwt: {secret: 'huangwei9527'},
	crypto: {secret: '#*#*huangwei9527*#*#'},
	baseUrl: ''
}
