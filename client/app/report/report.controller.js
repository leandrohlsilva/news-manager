'use strict';

angular.module('newsManagerApp')
  .controller('ReportCtrl', function ($scope, $http, socket) {

    $http.get('/api/enterprises').success(function(enterprises) {
      $scope.enterprises = enterprises;
    });

    function countTags(tagDistr, tags) {
    	angular.forEach(tags, function(value, key) {
    		if (!tagDistr[value]) tagDistr[value] = 0;
    		tagDistr[value] += 1;
    	});
    }


    /**
    * It is a counting matrix.
    * The first index is the tag. The second index is the gender.
    */
    function countTagsWithGender(tagDistr, testimonial) {
    	angular.forEach(testimonial.tags, function(value, key) {
    		if (!tagDistr[value]) {
    			tagDistr[value] = {};
    		}
    		if (!tagDistr[value][testimonial.gender || 'Indefinido']) {
    			tagDistr[value][testimonial.gender || 'Indefinido'] = 0;
    		}
    		tagDistr[value][testimonial.gender || 'Indefinido'] += 1;
    	});
    }

    function fillPieChart(tagDistr) {
    	$scope.distributionData = [];
		angular.forEach(tagDistr, function(value, key) {
			this.push({label: key, value: value});
		}, $scope.distributionData);
    }

    function fillHorizontalBarChart(tagDistrGender) {
    	var tagsByGender = {};
    	angular.forEach(tagDistrGender, function(genderCounts, tag) {
    		angular.forEach(genderCounts, function(count, gender) {
    			if (!tagsByGender[gender]) {
    				tagsByGender[gender] = [];
    			}
    			tagsByGender[gender].push({label: tag, value: count});
    		});
    	});

    	$scope.multiBarHorizontalData = [];
    	angular.forEach(tagsByGender, function(values, gender) {
    		$scope.multiBarHorizontalData.push({key: gender, values: values});
    	});

    }

    $scope.$watch('selectedEnterprise', function(enterprise) {
      if (enterprise) {
        $http.get('/api/testimonials', {params: {t: enterprise._id}}).success(function(testimonials) {
          $scope.testimonials = testimonials;
          $scope.briefing = {};
          var tagDistr = {}, tagDistrGender = {};
          angular.forEach($scope.testimonials, function(value, key) {
          	countTags(tagDistr, value.tags);
          	countTagsWithGender(tagDistrGender, value);
          });

          fillPieChart(tagDistr);

          fillHorizontalBarChart(tagDistrGender);

          

			function generateData() {
			  return stream_layers(3,10+Math.random()*100,.1).map(function(data, i) {
			    return {
			      key: 'Stream' + i,
			      values: data
			    };
			  });
			}

			/* Inspired by Lee Byron's test data generator. */
			function stream_layers(n, m, o) {
			  if (arguments.length < 3) o = 0;
			  function bump(a) {
			    var x = 1 / (.1 + Math.random()),
			        y = 2 * Math.random() - .5,
			        z = 10 / (.1 + Math.random());
			    for (var i = 0; i < m; i++) {
			      var w = (i / m - y) * z;
			      a[i] += x * Math.exp(-w * w);
			    }
			  }
			  return d3.range(n).map(function() {
			      var a = [], i;
			      for (i = 0; i < m; i++) a[i] = o + o * Math.random();
			      for (i = 0; i < 5; i++) bump(a);
			      return a.map(stream_index);
			    });
			}

			/* Another layer generator using gamma distributions. */
			function stream_waves(n, m) {
			  return d3.range(n).map(function(i) {
			    return d3.range(m).map(function(j) {
			        var x = 20 * j / m - i / 3;
			        return 2 * x * Math.exp(-.5 * x);
			      }).map(stream_index);
			    });
			}

			function stream_index(d, i) {
			  return {x: i, y: Math.max(0, d)};
			}


			$scope.multiBarData = generateData();

        });
      }
    });
  });
