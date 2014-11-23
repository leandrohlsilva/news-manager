/**
 * Using Rails-like standard naming convention for endpoints.
 * GET     /enterprises              ->  index
 * POST    /enterprises              ->  create
 * GET     /enterprises/:id          ->  show
 * PUT     /enterprises/:id          ->  update
 * DELETE  /enterprises/:id          ->  destroy
 */

'use strict';

var _ = require('lodash');
var Enterprise = require('./source.model');

// Get list of enterprise
exports.index = function(req, res) {
  Enterprise.find(function (err, things) {
    if(err) { return handleError(res, err); }
    return res.json(200, things);
  });
};

// Get a single enterprise
exports.show = function(req, res) {
  Enterprise.findById(req.params.id, function (err, thing) {
    if(err) { return handleError(res, err); }
    if(!thing) { return res.send(404); }
    return res.json(thing);
  });
};

// Creates a new enterprise in the DB.
exports.create = function(req, res) {
  Enterprise.create(req.body, function(err, thing) {
    if(err) { return handleError(res, err); }
    return res.json(201, thing);
  });
};

// Updates an existing enterprise in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  Enterprise.findById(req.params.id, function (err, thing) {
    if (err) { return handleError(res, err); }
    if(!thing) { return res.send(404); }
    var updated = _.merge(thing, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, thing);
    });
  });
};

// Deletes a enterprise from the DB.
exports.destroy = function(req, res) {
  Enterprise.findById(req.params.id, function (err, thing) {
    if(err) { return handleError(res, err); }
    if(!thing) { return res.send(404); }
    thing.remove(function(err) {
      if(err) { return handleError(res, err); }
      return res.send(204);
    });
  });
};

function handleError(res, err) {
  return res.send(500, err);
}