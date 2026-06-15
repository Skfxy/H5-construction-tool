module.exports = app => {
	const { mongoose } = app;
	const Schema = mongoose.Schema
	// Schema
	const wxSchema = new Schema({
		nickname: { type: String, default: '' },
    openid: { type: String, default: '' },
    sex: { type: Number, default: 0 }, // 0-未知，1-男，2-女
    city: { type: String, default: '' },
		// accessToken: { type: String, default: '' },
		// name: { type: String, default: '' },
		// email: { type: String, default: '' },
		// avatar: { type: String, default: '' }
	}, {timestamps: {createdAt: 'created', updatedAt: 'updated'}})
	return  mongoose.model('wxData', wxSchema);
};
