import React from 'react';
import { motion } from 'framer-motion';
import { Star, User, CheckCircle } from 'lucide-react';

const RatingDisplay = ({ ratings = [] }) => {
  const averageRating = ratings.length > 0 
    ? (ratings.reduce((sum, rating) => sum + rating.rating, 0) / ratings.length).toFixed(1)
    : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map(star => 
    ratings.filter(rating => rating.rating === star).length
  );

  const StarRating = ({ rating, size = 'w-4 h-4' }) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} ${
              star <= rating
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const RatingBar = ({ count, total, stars }) => {
    const percentage = total > 0 ? (count / total) * 100 : 0;
    
    return (
      <div className="flex items-center space-x-2 text-sm">
        <span className="w-8 text-gray-600">{stars}</span>
        <Star className="w-3 h-3 text-yellow-400 fill-current" />
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div 
            className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="w-8 text-gray-600 text-right">{count}</span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h3>
      
      {ratings.length > 0 ? (
        <>
          {/* Rating Summary */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Average Rating */}
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-800 mb-2">{averageRating}</div>
              <StarRating rating={Math.round(averageRating)} size="w-6 h-6" />
              <p className="text-gray-600 mt-2">Based on {ratings.length} reviews</p>
            </div>

            {/* Rating Breakdown */}
            <div className="space-y-2">
              {ratingCounts.map((count, index) => (
                <RatingBar 
                  key={5 - index}
                  stars={5 - index}
                  count={count}
                  total={ratings.length}
                />
              ))}
            </div>
          </div>

          {/* Individual Reviews */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {ratings.slice().reverse().map((rating, index) => (
              <motion.div
                key={rating.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-800">{rating.user}</span>
                        {rating.verified && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <StarRating rating={rating.rating} />
                        <span className="text-sm text-gray-500">• {rating.date}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {rating.category.charAt(0).toUpperCase() + rating.category.slice(1)}
                  </span>
                </div>
                
                {rating.review && (
                  <p className="text-gray-700 leading-relaxed">{rating.review}</p>
                )}
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-8">
          <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-gray-600 mb-2">No reviews yet</h4>
          <p className="text-gray-500">Be the first to share your experience!</p>
        </div>
      )}
    </div>
  );
};

export default RatingDisplay;

