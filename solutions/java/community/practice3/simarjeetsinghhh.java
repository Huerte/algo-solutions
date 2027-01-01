// Note: Track the minimum stock price seen so far while iterating through the array once. At each day, update the minimum price if a lower value is found, or update the maximum profit using currentPrice - minPrice.

//
// Write your own solution below.
// Keep the same function or class names as solutions/java/practice3.java
class practice3 {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;

        for (int price : prices) {
            if (price < minPrice) {
                minPrice = price;
            } else if (price - minPrice > maxProfit) {
                maxProfit = price - minPrice;
            }
        }

        return maxProfit;
    }
}
