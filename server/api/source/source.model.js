'use strict';

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var SourceSchema = new Schema({
    link: {
        type: String,
        key: 'hash'
    },
    name: String,
    labels: [String]
});
module.exports = mongoose.model('SourceNewsManager', SourceSchema);
