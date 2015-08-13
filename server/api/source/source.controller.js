/**
 * Using Rails-like standard naming convention for endpoints.
 * GET     /sources              ->  index
 * POST    /sources              ->  create
 * GET     /sources/:id          ->  show
 * PUT     /sources/:id          ->  update
 * DELETE  /sources/:id          ->  destroy
 */

'use strict';

var Source = require('./source.model');
var passport = require('passport');
var config = require('../../config/environment');
var jwt = require('jsonwebtoken');


exports.create = function (req, res, next) {
  var newSource = new Source(req.body);
  newSource.save(function(err, user) {
    if (err) return validationError(res, err);
    res.json({ user: user });
  });
};

exports.index = function (req, res){
    Source.find({}, function(err, sources){
        console.log(sources, 'sources');
        if (err) return res.send(500, err);
        res.json(200, sources);
    });
};

exports.destroy = function (req, res){
    Source.findByIdAndRemove(req.params.id, function(err, user){
        if(err) return res.send(500, err);
        return res.send(204);
    });
}
