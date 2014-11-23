'use strict';

var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var EnterpriseSchema = new Schema({
  name: String,
  location: String,
  active: Boolean
});

module.exports = mongoose.model('Source', EnterpriseSchema);