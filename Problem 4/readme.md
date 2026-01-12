
----------------------------------------------------------------------

function sum_to_n_a(n: number): number {
	let sum = 0;
	for (let i = 1; i <= n; i++) {
		sum += i;
	}
	return sum;
}

//Complexity: It is straightforward and safe
//Efficiency: Efficient for small to medium values of n

----------------------------------------------------------------------

function sum_to_n_b(n: number): number {
	return (n * (n + 1)) / 2;
}

//Complexity: Fastest and most efficient
//Efficiency: Most efficient solution overall

----------------------------------------------------------------------

function sum_to_n_c(n: number): number {
	if (n <= 0) return 0;
	return n + sum_to_n_c(n - 1);
}

//Complexity: Clean and expressive
//Efficiency: Least efficient due to recursion overhead

----------------------------------------------------------------------