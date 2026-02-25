const mongoose  = require ('mongoose');

const standardSchema = new mongoose.Schema({
    name :{
        type: String,
        required: true
    },
    createdby : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }
    
},
    {timestamps: true}
);

module.exports = mongoose.model('Standard', standardSchema);