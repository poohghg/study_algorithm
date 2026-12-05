import MyPriorityQueue from '../dataStructure/MyPriorityQueue';

export default {};

const getLottoNums = (fixedNums: number[] = [], count: number = 1) => {
  const getLottoNums = () => {
    const set: Set<number> = new Set(
      fixedNums.filter((num) => num >= 1 && num <= 45),
    );

    while (set.size < 6) {
      const randomNumber = Math.floor(Math.random() * 45) + 1;
      set.add(randomNumber);
    }

    return Array.from(set).sort((a, b) => a - b);
  };

  const result: number[][] = [];

  for (let i = 0; i < count; i++) {
    result.push(getLottoNums());
  }

  return result;
};

console.log(getLottoNums([], 3));

function digitSum(s: string, k: number): string {
  const sumOfString = (s: string) => {
    if (s.length <= k) return s;

    const n = s.length;
    let result: string = '';
    for (let i = 0; i < n; i = i + k) {
      let num = 0;
      for (let j = i; j < n && j < i + k; j++) {
        num += Number.parseInt(s[j], 10);
      }

      result += num.toString();
    }

    return result;
  };

  let result = sumOfString(s);
  while (k < result.length) {
    result = sumOfString(result);
  }

  return result;
}

console.log(digitSum('11111222223', 3));

function checkString(s: string): boolean {
  let hasB = false;

  for (const sElement of s) {
    if (sElement === 'b') hasB = true;
    else if (hasB && sElement === 'a') return false;
  }

  return true;
}

// console.log(checkString('aaabbb'));

function shortestPath(
  n: number,
  edges: number[][],
  labels: string,
  k: number,
): number {
  const graph: number[][][] = Array.from({ length: n }, () => []);

  for (const [s, e, w] of edges) {
    graph[s].push([e, w]);
  }

  const dist = Array.from({ length: n }, () => Array(k + 1).fill(Infinity));
  dist[0][1] = 0;
  // start,총점,cnt
  const queue = new MyPriorityQueue<[number, number, number]>(
    (a, b) => a[1] < b[1],
  );

  queue.push([0, 0, 1]);

  while (queue.size) {
    const [node, cost, cnt] = queue.pop()!;

    if (dist[node][cnt] < cost) continue;

    if (node === n - 1) return cost;

    for (const [next, weight] of graph[node]) {
      const nextCnt = labels[node] === labels[next] ? cnt + 1 : 1;

      if (k < nextCnt) continue;

      const newCost = cost + weight;

      if (dist[next][nextCnt] <= newCost) continue;
      dist[next][nextCnt] = newCost;
      queue.push([next, newCost, nextCnt]);
    }
  }

  return -1;
}

console.log(
  shortestPath(
    3,
    [
      [0, 1, 1],
      [1, 2, 1],
      [0, 2, 3],
    ],
    'aab',
    1,
  ),
);

function countIslands(grid: number[][], k: number): number {
  const canMove = (x: number, y: number) => 0 <= x && x < n && 0 <= y && y < m;

  const sumOfLand = (x: number, y: number) => {
    const queue: [number, number][] = [[x, y]];
    let sum = grid[x][y];
    grid[x][y] = 0;

    while (queue.length) {
      const [cx, cy] = queue.pop()!;

      for (const [dx, dy] of moves) {
        const [nx, ny] = [cx + dx, cy + dy];

        if (!canMove(nx, ny) || grid[nx][ny] === 0) continue;

        sum += grid[nx][ny];
        grid[nx][ny] = 0;
        queue.push([nx, ny]);
      }
    }

    return sum;
  };

  const n = grid.length;
  const m = grid[0].length;
  const moves = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  let result = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (grid[i][j] !== 0) {
        const sum = sumOfLand(i, j);
        result += sum % k === 0 ? 1 : 0;
      }
    }
  }

  return result;
}

// console.log(
//   countIslands(
//     [
//       [0, 2, 1, 0, 0],
//       [0, 5, 0, 0, 5],
//       [0, 0, 1, 0, 0],
//       [0, 1, 4, 7, 0],
//       [0, 2, 0, 0, 8],
//     ],
//     5,
//   ),
// );

function closedIsland(grid: number[][]): number {
  const n = grid.length;
  const m = grid[0].length;
  const moves = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  const canMove = (x: number, y: number) => 0 <= x && x < n && 0 <= y && y < m;

  const island = (x: number, y: number) => {
    const q: [number, number][] = [[x, y]];
    let isClose = true;

    while (q.length) {
      const [cx, cy] = q.pop()!;

      for (const [dx, dy] of moves) {
        const [nx, ny] = [cx + dx, cy + dy];
        if (!canMove(nx, ny)) {
          isClose = false;
          continue;
        }

        if (grid[nx][ny] === 0) {
          grid[nx][ny] = 1;
          q.push([nx, ny]);
        }
      }
    }

    return isClose ? 1 : 0;
  };

  let result = 0;
  for (let i = 1; i < n - 1; i++) {
    for (let j = 1; j < m - 1; j++) {
      if (grid[i][j] === 0) {
        grid[i][j] = 1;
        result += island(i, j);
      }
    }
  }

  return result;
}

// console.log(
//   closedIsland([
//     [1, 0, 1, 1, 1],
//     [1, 0, 0, 0, 1],
//     [1, 1, 1, 1, 1],
//   ]),
// );

function scoreOfParentheses(s: string): number {
  const stack = [0];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(0);
    } else {
      const score = Math.max(1, stack.pop()! * 2);
      stack[stack.length - 1] += score;
    }
  }

  return stack[stack.length - 1];
}

function sumCounts(nums: number[]): number {
  let result = 0;
  const n = nums.length;

  for (let i = 0; i < n; i++) {
    const set = new Set<number>();
    for (let j = i; j < n; j++) {
      set.add(nums[j]);
      const size = set.size;
      result += size * size;
    }
  }

  return result;
}

// console.log(sumCounts([1, 2, 3]));

function targetIndices(nums: number[], target: number): number[] {
  const result: number[] = [];

  let less = 0;
  let equal = 0;

  for (const num of nums) {
    if (num < target) less++;
    if (num === target) equal++;
  }

  for (let i = less; i < less + equal; i++) {
    result.push(i);
  }

  return result;
}

// console.log(targetIndices([1, 2, 2, 3, 2, 2, 2, 2], 2));

function removeOuterParentheses(s: string): string {
  let result = '';
  let count = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      if (count > 0) result += '(';
      count++;
    } else {
      count--;
      if (count > 0) result += ')';
    }
  }

  return result;
}

// console.log(removeOuterParentheses('(()())(())(()(()))'));

function maxAlternatingSum(nums: number[]): number {
  // 짝수에 가장 큰수들 ?
  // 홀수에 가장 작은수들 ?
  const n = nums.length;
  const mid = Math.ceil(n / 2);
  const squares: number[] = nums.map((n) => n ** 2).sort((a, b) => b - a);

  let result = 0;
  for (let i = 0; i < mid; i++) {
    result += squares[i];
  }

  for (let i = mid; i < n; i++) {
    result -= squares[i];
  }

  return result;
}

// console.log(maxAlternatingSum([-1, -1, 2, -2, 3, -3]));
function minAddToMakeValid(s: string): number {
  let result = 0;
  let open = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      open++;
    } else {
      if (0 < open) {
        open--;
      } else {
        result++;
      }
    }
  }

  return open + result;
}

// console.log(minAddToMakeValid('(()('));

function generateParenthesis(n: number): string[] {
  const result: string[] = [];

  const dfs = (s: string, open: number, close: number) => {
    if (open === n && close === n) {
      result.push(s);
      return;
    }

    if (open < n) {
      dfs(s + '(', open + 1, close);
    }

    if (close < open) {
      dfs(s + ')', open, close + 1);
    }
  };

  dfs('', 0, 0);
  return result;
}

// console.log(generateParenthesis(3));

//https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/?envType=daily-question&envId=2026-10-01
function evaluate(s: string, knowledge: string[][]): string {
  const keys = new Map(knowledge as [string, string][]);
  let result = '';

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (char === '(') {
      let temp = '';
      let j = i + 1;

      while (s[j] !== ')') {
        temp += s[j];
        j++;
      }

      result += keys.has(temp) ? keys.get(temp)! : '?';
      i = j;
    } else {
      result += char;
    }
  }

  return result;
}

// console.log(
//   evaluate('(name)is(age)yearsold', [
//     ['name', 'bob'],
//     ['age', 'two'],
//   ]),
// );

//https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/?envType=daily-question&envId=2026-09-30
function maxDepth(s: string): number {
  let max = 0;
  let dep = 0;

  for (const e of s) {
    if (e === ')') {
      max = Math.max(max, dep);
      dep--;
      continue;
    }

    if (e === '(') dep++;
  }

  return max;
}

// console.log(maxDepth('()(())((()()))'));

//https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/?envType=daily-question&envId=2026-09-30
function smallestIndex(nums: number[]): number {
  const sumOfDigits = (num: number) => {
    let res = num;
    let sum = 0;

    while (0 < res) {
      sum += res % 10;
      res = Math.floor(res / 10);
    }

    return sum;
  };

  const n = nums.length;

  for (let i = 0; i < n; i++) {
    if (sumOfDigits(nums[i]) === i) return i;
  }

  return -1;
}

// console.log(smallestIndex([1, 10, 11]));

//https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/?envType=daily-question&envId=2026-09-18
function minSumOfLengths(arr: number[], target: number): number {
  // 겹치지 않아야함.
  const n = arr.length;
  const dp = Array(n + 1).fill(Infinity);

  let min = n + 1;
  let sum = 0;
  let l = 0;

  for (let r = 0; r < n; r++) {
    sum += arr[r];

    while (target < sum) {
      sum -= arr[l];
      l++;
    }

    if (sum === target) {
      const size = r - l + 1;
      min = Math.min(min, dp[l] + size);
      dp[r + 1] = Math.min(dp[r], size);
    } else {
      dp[r + 1] = dp[r];
    }
  }

  return min === n + 1 ? -1 : min;
}

// console.log(minSumOfLengths([1, 7, 6, 1], 7));

//https://leetcode.com/problems/removing-minimum-and-maximum-from-array/?envType=daily-question&envId=2026-09-16
function minimumDeletions1(nums: number[]): number {
  const n = nums.length;
  let minIndex = 0;
  let maxIndex = 0;
  for (let i = 0; i < n; i++) {
    const num = nums[i];

    if (num < nums[minIndex]) {
      minIndex = i;
    }

    if (nums[maxIndex] < num) {
      maxIndex = i;
    }
  }

  const leftIndex = Math.min(minIndex, maxIndex);
  const rightIndex = Math.max(minIndex, maxIndex);
  let min = n;
  min = Math.min(min, rightIndex + 1);
  min = Math.min(min, n - leftIndex);
  min = Math.min(min, leftIndex + 1 + n - rightIndex);

  return min;
}

// console.log(minimumDeletions1([2, 10, 7, 5, 4, 1, 8, 6]));

function mirrorDistance(n: number): number {
  let rest = n;
  let reverse = 0;
  while (0 < rest) {
    reverse = reverse * 10 + (rest % 10);
    rest = Math.floor(rest / 10);
  }

  return Math.abs(reverse - n);
}

// console.log(mirrorDistance(25));

//https://leetcode.com/problems/unique-3-digit-even-numbers/?envType=daily-question&envId=2026-09-14
function totalNumbers(digits: number[]): number {
  const freq = Array(10).fill(0);

  for (const digit of digits) {
    freq[digit]++;
  }

  let result = 0;
  for (let i = 1; i < 10; i++) {
    if (!freq[i]) continue;
    freq[i]--;

    for (let j = 0; j < 10; j++) {
      if (!freq[j]) continue;
      freq[j]--;

      for (let k = 0; k < 10; k += 2) {
        if (!freq[k]) continue;
        result++;
      }
      freq[j]++;
    }
    freq[i]++;
  }

  return result;
}

// console.log(totalNumbers([1, 2, 3, 4]));

//https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/?envType=daily-question&envId=2026-09-10
function lexicographicallySmallestArray(
  nums: number[],
  limit: number,
): number[] {
  const paris = nums.map((v, index) => [v, index]).sort((a, b) => a[0] - b[0]);
  const n = nums.length;
  const result: number[] = Array(n).fill(0);
  let l = 0;

  while (l < n) {
    let r = l + 1;
    while (r < n && paris[r][0] - paris[r - 1][0] <= limit) {
      r++;
    }

    // 그룹 내 인덱스를 정렬한다.
    const group = paris.slice(l, r).sort((a, b) => a[1] - b[1]);
    for (let i = 0; i < group.length; i++) {
      const idx = group[i][1];
      // 그룹 내 작은 인덱스에 현재 그룹의 값을 넣는다.
      result[idx] = paris[l + i][0];
    }

    l = r;
  }

  return result;
}

//https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/?envType=daily-question&envId=2026-09-09
function lexGreaterPermutation(s: string, target: string): string {
  const hasUpperCode = (code: number) => {
    for (let j = code; j < 26; j++) {
      if (counts[j]) return true;
    }
    return false;
  };

  // target보다 커야하는 가장 작은 문자열
  const n = target.length;
  let result = '';
  const counts = Array(122 - 97 + 1).fill(0);

  for (let i = 0; i < n; i++) {
    const code = s.charCodeAt(i);
    counts[code - 97] = counts[code - 97] + 1;
  }

  //dfs로 체크해야하네.
  // 결국 target보다 큰자리수를 먼저 찾아내는게 포인트
  for (let i = 0; i < n; i++) {
    const targetCode = target.charCodeAt(i) - 97;

    // 다음 코드중에 큰게 있어여한다.
    if (counts[targetCode] && hasUpperCode(target.charCodeAt(i + 1) - 97)) {
      result += target[i];
      counts[targetCode]--;
      continue;
    }

    let isBreak = false;
    for (let j = targetCode + 1; j < 26; j++) {
      if (counts[j]) {
        result += String.fromCharCode(j + 97);
        counts[j]--;
        isBreak = true;
        break;
      }
    }
    if (isBreak) break;
    return '';
  }

  for (let i = 0; i < 26; i++) {
    if (counts[i]) {
      result += String.fromCharCode(i + 97).repeat(counts[i]);
    }
  }

  return target < result ? result : '';
}

// console.log(lexGreaterPermutation('ab', 'ab'));

//https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/?envType=daily-question&envId=2026-09-07
function shortestBeautifulSubstring(s: string, k: number): string {
  let result: string = '';
  let minSize = Infinity;
  let count = 0;
  let l = 0;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    if (c === '1') count++;

    while (k <= count) {
      const size = r - l + 1;

      if (size < minSize) {
        minSize = size;
        result = s.substring(l, r + 1);
      } else if (size === minSize && s.substring(l, r + 1) < result) {
        result = s.substring(l, r + 1);
      }

      if (s[l] === '1') count--;
      l++;
    }
  }

  return result;
}

// console.log(shortestBeautifulSubstring('100011001', 3));

function searchInsert(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return left;
}

//https://leetcode.com/problems/smallest-stable-index-i/description/?envType=daily-question&envId=2026-09-04
function firstStableIndex(nums: number[], k: number): number {
  const n = nums.length;
  const mins = Array(n).fill(Infinity);
  let min = Infinity;
  for (let i = n - 1; 0 <= i; i--) {
    min = Math.min(min, nums[i]);
    mins[i] = min;
  }

  let max = 0;
  for (let i = 0; i < n; i++) {
    max = Math.max(max, nums[i]);
    if (max - mins[i] <= k) return i;
  }

  return -1;
}

// console.log(firstStableIndex([6, 1, 4], 5));

//https://leetcode.com/problems/construct-uniform-parity-array-ii/description/?envType=daily-question&envId=2026-09-03
function uniformArray(nums1: number[]): boolean {
  let minOdd = Infinity;
  let minEven = Infinity;
  for (const number of nums1) {
    if (number % 2 === 0) {
      minEven = Math.min(minEven, number);
    } else {
      minOdd = Math.min(minOdd, number);
    }
  }

  if (minOdd === Infinity || minEven === Infinity) return true;
  return minOdd < minEven;
}

// console.log(uniformArray([4, 6]));

//https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/?envType=daily-question&envId=2026-08-26
function checkDivisibility(n: number): boolean {
  let res = n;
  let sum = 0;
  let multiple = 1;

  while (0 < res) {
    const last = res % 10;
    sum += last;
    multiple *= last;
    res = Math.floor(res / 10);
  }

  return n % (sum + multiple) === 0;
}

// console.log(checkDivisibility(992));

//https://leetcode.com/problems/smallest-missing-multiple-of-k/?envType=daily-question&envId=2026-08-26
function missingMultiple(nums: number[], k: number): number {
  const set = new Set(nums);

  let i = 1;
  while (set.has(i * k)) {
    i++;
  }

  return k * i;
}

//https://leetcode.com/problems/set-matrix-zeroes/
function setZeroes(matrix: number[][]): void {
  const m = matrix.length;
  const n = matrix[0].length;

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 0) {
        for (let k = 0; k < m; k++) {
          if (matrix[k][j] !== 0) matrix[k][j] = 0.5;
        }
        for (let k = 0; k < n; k++) {
          if (matrix[i][k] !== 0) matrix[i][k] = 0.5;
        }
      }
    }
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 0.5) {
        matrix[i][j] = 0;
      }
    }
  }
}

// console.log(
//   setZeroes([
//     [0, 1, 2, 0],
//     [3, 4, 5, 2],
//     [1, 3, 1, 5],
//   ]),
// );

//https://leetcode.com/problems/distribute-elements-into-two-arrays-i/?envType=daily-question&envId=2026-08-22
function resultArray(nums: number[]): number[] {
  const array1: number[] = [nums[0]];
  const array2: number[] = [nums[1]];

  let i = 0;
  let j = 0;
  for (let k = 2; k < nums.length; k++) {
    if (array2[j] < array1[i]) {
      array1.push(nums[k]);
      i++;
    } else {
      array2.push(nums[k]);
      j++;
    }
  }

  return [...array1, ...array2];
}

// console.log(resultArray([5, 4, 3, 8]));

//https://leetcode.com/problems/find-the-largest-almost-missing-integer/?envType=daily-question&envId=2026-08-18
function largestInteger(nums: number[], k: number): number {
  const n = nums.length;

  if (k === n) return Math.max(...nums);

  if (k === 1) {
    const counts = nums.reduce((acc, n) => {
      acc.set(n, (acc.get(n) ?? 0) + 1);
      return acc;
    }, new Map<number, number>());

    let max = -1;
    for (const [k, v] of counts) {
      if (v === 1) max = Math.max(k, max);
    }

    return max;
  }

  const left = nums[0];
  const right = nums[n - 1];
  const copy = nums.slice(1, n - 1);
  const hasLeft = copy.includes(left);
  const hasRight = copy.includes(right);

  if (left === right) return -1;
  if (!hasLeft && !hasRight) return Math.max(left, right);
  if (hasLeft && !hasRight) return right;
  if (!hasLeft && hasRight) return left;

  return -1;
}

//https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/?envType=daily-question&envId=2026-08-17
function numberOfSubstrings(s: string): number {
  const n = s.length;
  const counts = [0, 0, 0];

  let left = 0;
  let result = 0;
  for (let i = 0; i < n; i++) {
    counts[s.charCodeAt(i) - 97]++;

    while (counts.every((v) => 0 < v)) {
      result += n - i;
      counts[s.charCodeAt(left) - 97]--;
      left++;
    }
  }

  return result;
}

// 각 자리 이후 처음 나타나는 a b c의 위치
// console.log(numberOfSubstrings('aaaabbcc'));

//https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/?envType=daily-question&envId=2026-08-14
function maximumLengthSubstring(s: string): number {
  let max = 1;
  let left = 0;
  const counts = new Map<string, number>();
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    counts.set(c, (counts.get(c) ?? 0) + 1);
    while (2 < counts.get(c)!) {
      counts.set(s[left], counts.get(s[left])! - 1);
      left++;
    }

    max = Math.max(max, right - left + 1);
  }

  return max;
}

//https://leetcode.com/problems/maximize-active-section-with-trade-i/description/
function maxActiveSectionsAfterTrade(s: string): number {
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '1') count++;
  }

  const zeros = s
    .split('1')
    .filter((c) => c)
    .map((c) => c.length);

  let max = 0;
  for (let i = 1; i < zeros.length; i++) {
    max = Math.max(max, zeros[i - 1] + zeros[i]);
  }

  return count + max;
}

// console.log(maxActiveSectionsAfterTrade('100110'));

//https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/?envType=daily-question&envId=2026-08-12
function maxSubarrayLength(nums: number[], k: number): number {
  const counts = new Map<number, number>();
  counts.set(nums[0], 1);

  let maxSize = 1;
  let l = 0;
  for (let r = 1; r < nums.length; r++) {
    const num = nums[r];
    counts.set(num, (counts.get(num) ?? 0) + 1);

    while (k < counts.get(num)!) {
      const lNum = nums[l];
      counts.set(lNum, counts.get(lNum)! - 1);
      l++;
    }

    maxSize = Math.max(maxSize, r - l + 1);
  }

  return maxSize;
}

// console.log(maxSubarrayLength([1, 2, 3, 1, 2, 3, 1, 2], 2));

//https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/?envType=daily-question&envId=2026-08-11
function validSequence(word1: string, word2: string): number[] {
  const n1 = word1.length;
  const n2 = word2.length;
  const last = Array(n2).fill(-1);

  let j = n2 - 1;
  for (let i = word1.length - 1; 0 <= i && 0 <= j; i--) {
    if (word1[i] === word2[j]) {
      last[j] = i;
      j--;
    }
  }

  const result: number[] = [];
  let canSkip = false;
  j = 0;
  for (let i = 0; i < n1 && j < n2; i++) {
    if (word1[i] === word2[j]) {
      result.push(i);
      j++;
    } else if (!canSkip && (j === n2 - 1 || i < last[j + 1])) {
      canSkip = true;
      result.push(i);
      j++;
    }
  }

  return result.length === n2 ? result : [];
}

// console.log(validSequence('abcb', 'bc'));

//https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/?envType=daily-question&envId=2026-08-11
function missingInteger(nums: number[]): number {
  let sum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i - 1] + 1 === nums[i]) sum += nums[i];
    else break;
  }

  const set = new Set(nums);
  while (set.has(sum)) {
    sum++;
  }
  return sum;
}

// console.log(missingInteger([37, 1, 2, 9, 5, 8, 5, 2, 9, 4]));

//https://leetcode.com/problems/stone-game-ii/?envType=daily-question&envId=2026-08-11
function stoneGameII(piles: number[]): number {
  const n = piles.length;
  const suffixSum = Array(n).fill(0);

  suffixSum[n - 1] = piles[n - 1];
  for (let i = n - 2; 0 <= i; i--) {
    suffixSum[i] = suffixSum[i + 1] + piles[i];
  }

  const memo = Array.from({ length: n }, (): number[] => Array(n + 1).fill(-1));

  const dfs = (i: number, m: number) => {
    if (i === n) return 0;
    if (n <= i + 2 * m) return suffixSum[i];
    if (memo[i][m] !== -1) return memo[i][m];

    let max = 0;
    for (let x = 1; x <= 2 * m; x++) {
      const opponent = dfs(i + x, Math.max(x, m));
      max = Math.max(max, suffixSum[i] - opponent);
    }

    memo[i][m] = max;
    return max;
  };

  const result = dfs(0, 1);
  return result;
}

// console.log(stoneGameII([2, 7, 9, 4, 4]));

function countAndSay(n: number): string {
  const encode = (s: string) => {
    const n = s.length;
    let prev = s[0];
    let count = 1;
    let result = '';

    for (let i = 1; i < n; i++) {
      const char = s[i];
      if (char === prev) {
        count++;
      } else {
        result += `${count}${prev}`;
        count = 1;
        prev = char;
      }
    }

    result += `${count}${prev}`;
    return result;
  };

  let result = '1';
  for (let i = 1; i < n; i++) {
    result = encode(result);
  }
  return result;
}

// console.log(countAndSay(4));

//https://leetcode.com/problems/smallest-divisible-digit-product-i/?envType=daily-question&envId=2026-08-06
function smallestNumber(n: number, t: number): number {
  for (let i = n; i <= 100; i++) {
    let temp = i;
    let product = 1;

    while (0 < temp) {
      const digit = temp % 10;
      if (digit === 0) return i;
      product *= digit;
      temp = Math.floor(temp / 10);
    }

    if (product % t === 0) return i;
  }

  return n;
}

//https://leetcode.com/problems/remove-methods-from-project/description/?envType=daily-question&envId=2026-08-05
function remainingMethods(
  n: number,
  k: number,
  invocations: number[][],
): number[] {
  const graph: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < invocations.length; i++) {
    const [s, e] = invocations[i];
    graph[s].push(e);
  }

  const visited = new Set<number>();
  const dfs = (node: number) => {
    visited.add(node);
    for (const nextNode of graph[node]) {
      if (!visited.has(nextNode)) dfs(nextNode);
    }
  };
  dfs(k);

  // 정상적인 메서드에서 의심스러운 메서드를 단 하나라도 호출 한다면 삭제할 수 없다.
  for (const [s, e] of invocations) {
    if (!visited.has(s) && visited.has(e))
      return Array.from({ length: n }, (_, i) => i);
  }

  const result: number[] = [];
  for (let i = 0; i < n; i++) {
    if (!visited.has(i)) result.push(i);
  }

  return result;
}

// console.log(
//   remainingMethods(5, 0, [
//     [1, 2],
//     [0, 2],
//     [0, 1],
//     [3, 4],
//   ]),
// );

//https://leetcode.com/problems/predict-the-winner/solutions/8433726/easy-to-understand-basic-recursive-funct-x0wa/?envType=daily-question&envId=2026-08-03
function uniquePaths(m: number, n: number): number {
  const dp = Array.from({ length: m }, () => Array(n).fill(0));

  for (let i = 0; i < m; i++) dp[i][0] = 1;

  for (let i = 0; i < n; i++) dp[0][i] = 1;

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    }
  }

  return dp[m - 1][n - 1];
}

// console.log(uniquePaths(3, 7));

function findMissingElements(nums: number[]): number[] {
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const set = new Set(nums);
  const result: number[] = [];

  for (let i = min; i <= max; i++) {
    if (!set.has(i)) result.push(i);
  }

  return result;
}

function predictTheWinner(nums: number[]): boolean {
  const n = nums.length;
  const memo = Array.from({ length: n }, () => Array(n).fill(undefined));

  // 1 5 3
  const dfs = (left: number, right: number): number => {
    if (left === right) return nums[left];
    if (memo[left][right] !== undefined) return memo[left][right];

    const pickLeft = nums[left] - dfs(left + 1, right);
    const pickRight = nums[right] - dfs(left, right - 1);
    memo[left][right] = Math.max(pickLeft, pickRight);
    return memo[left][right];
  };

  const result = dfs(0, n - 1);
  return result >= 0;
}

// console.log(predictTheWinner([1, 5, 3, 4]));

function minimumPushes1(word: string): number {
  const counts = new Map<string, number>();
  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    counts.set(char, (counts.get(char) ?? 0) + 1);
  }

  const sortedCounts = Array.from(counts).sort((a, b) => b[1] - a[1]);
  let result = 0;
  for (let i = 0; i < sortedCounts.length; i++) {
    const [_, count] = sortedCounts[i];
    result += count * (Math.floor(i / 8) + 1);
  }

  return result;
}

// console.log(minimumPushes1('aabbccddeeffgghhiiiiii'));

function minimumPushes(word: string): number {
  let size = word.length;
  let n = 1;
  let result = 0;

  while (8 <= size) {
    size -= 8;
    result += n * 8;
    n++;
  }
  return result + n * size;
}

// console.log(minimumPushes('acolkxjbizfmhnrdq'));

//https://leetcode.com/problems/combination-sum/
function combinationSum(candidates: number[], target: number): number[][] {
  const n = candidates.length;
  const result: number[][] = [];

  const dfs = (start: number = 0, sum: number = 0, arr: number[] = []) => {
    if (target <= sum) {
      if (sum === target) result.push([...arr]);
      return;
    }

    for (let i = start; i < n; i++) {
      arr.push(candidates[i]);
      dfs(i, sum + candidates[i], arr);
      arr.pop();
    }
  };

  dfs();
  return result;
}

// console.log(combinationSum([2, 3, 6, 7], 7));

function maxProduct1(nums: number[]): number {
  let max = 0;
  const counts = nums.reduce((acc, n) => {
    acc.set(n, (acc.get(n) ?? 0) + 1);
    if (max < n) max = n;
    return acc;
  }, new Map<number, number>());

  for (let i = max; 0 <= i; i--) {
    if (!counts.has(i)) continue;
    if (2 <= counts.get(i)!) return (i - 1) * (i - 1);
    for (let j = i - 1; 0 <= j; j--) {
      if (counts.has(j)) return (i - 1) * (j - 1);
    }
  }

  return 0;
}

function smallestPalindrome(s: string): string {
  const counts = new Map<number, number>();
  for (let i = 0; i < s.length; i++) {
    const charCode = s[i].charCodeAt(0);
    counts.set(charCode, (counts.get(charCode) ?? 0) + 1);
  }

  let left = '';
  let right = '';
  let center = '';

  for (let i = 97; i <= 122; i++) {
    if (!counts.has(i)) continue;

    const count = counts.get(i)!;

    if (count % 2 !== 0) center = String.fromCharCode(i);

    for (let j = 0; j < Math.floor(count / 2); j++) {
      left += String.fromCharCode(i);
      right = String.fromCharCode(i) + right;
    }
  }

  return left + center + right;
}

// console.log('test', smallestPalindrome('inini'));

function maxSubArray(nums: number[]): number {
  let maxSum = -Infinity;
  let currSum = 0;

  for (const n of nums) {
    currSum += n;

    if (maxSum < currSum) {
      maxSum = currSum;
    }

    if (currSum < 0) {
      currSum = 0;
    }
  }

  return maxSum;
}

// console.log(maxSubArray([-7, -5, 1, 3, -1, 5, 2]));

function maximumProduct(nums: number[]): number {
  // 1.만약에 모두 양수 또는 음수라면
  // 최대값 3개를 곱한다.
  // 2.음수와 양수가 석여있다면
  // 양수 최대값 * 음수 최소값, 음수 최소값-1 || 최대값 3개를 곱한다.
  nums.sort((a, b) => b - a);
  const n = nums.length;
  return Math.max(
    nums[0] * nums[1] * nums[2],
    nums[0] * nums[n - 1] * nums[n - 2],
  );
}

// console.log(maximumProduct([-100, -98, -1, 2, 3, 4]));

//https://leetcode.com/problems/maximum-product-of-two-digits/?envType=daily-question&envId=2026-07-25
function maxProduct(n: number): number {
  const counts = new Map<number, number>();
  while (0 < n) {
    const res = n % 10;
    counts.set(res, (counts.get(res) ?? 0) + 1);
    n = Math.floor(n / 10);
  }

  for (let i = 9; 0 <= i; i--) {
    if (2 <= counts.get(i)!) return i * i;
    if (counts.has(i)) {
      for (let j = i - 1; 0 <= j; j--) {
        if (counts.has(j)) return i * j;
      }
    }
  }

  return 0;
}

// console.log(maxProduct(124));

function findGCD(nums: number[]): number {
  let minNum = Math.min(...nums);
  let maxNum = Math.max(...nums);

  while (maxNum !== 0) {
    const temp = maxNum;
    maxNum = minNum % maxNum;
    minNum = temp;
  }

  return minNum;
}

// console.log(findGCD([2, 5, 6, 9, 10]));

//https://leetcode.com/problems/rank-transform-of-an-array/?envType=daily-question&envId=2026-07-23
function arrayRankTransform(arr: number[]): number[] {
  const sortedArr = Array.from(new Set(arr)).sort((a, b) => a - b);
  const rankMap = new Map<number, number>();

  for (let i = 0; i < sortedArr.length; i++) {
    rankMap.set(sortedArr[i], i + 1);
  }

  return arr.map((x) => rankMap.get(x)!);
}

// console.log(arrayRankTransform([37, 12, 28, 9, 100, 56, 80, 5, 12]));

//https://leetcode.com/problems/maximum-building-height/?envType=daily-question&envId=2026-07-23
function maxBuilding(n: number, restrictions: number[][]): number {
  // const maxHeights: number[] = Array.from({ length: n - 1 }, (_, i) => i + 1);
  const maxHeights: number[] = [];

  for (let i = 0; i < n - 2; i++) {
    maxHeights[i] = i;
  }

  for (const [i, max] of restrictions) {
    maxHeights[i - 1] = Math.min(max, maxHeights[i - 1]);
  }

  for (let i = 1; i < n; i++) {
    maxHeights[i] = Math.min(maxHeights[i - 1] + 1, maxHeights[i]);
  }

  for (let i = n - 2; 0 <= i; i--) {
    maxHeights[i] = Math.min(maxHeights[i + 1] + 1, maxHeights[i]);
  }

  return Math.max(...maxHeights);
}

// console.log(maxBuilding(1000000000, []));

//https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/?envType=daily-question&envId=2026-07-22
function smallestSubsequence(s: string): string {
  const counts = new Map<string, number>();
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    counts.set(char, (counts.get(char) ?? 0) + 1);
  }

  const stack: string[] = [];
  const stackSet = new Set<string>();
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    counts.set(char, counts.get(char)! - 1);

    if (!stackSet.has(char)) {
      let top = stack[stack.length - 1];
      while (char < top && 0 < counts.get(top)!) {
        stack.pop();
        stackSet.delete(top);
        top = stack[stack.length - 1];
      }

      stackSet.add(char);
      stack.push(char);
    }
  }

  return stack.join('');
}

// console.log(smallestSubsequence('cbaacabcaaccaacababa'));
// console.log(smallestSubsequence('cbac'));

//https://leetcode.com/problems/find-the-maximum-number-of-elements-in-subset/description/?envType=daily-question&envId=2026-07-21
function maximumLength(nums: number[]): number {
  const counts = nums.reduce((counts, num) => {
    counts.set(num, (counts.get(num) ?? 0) + 1);
    return counts;
  }, new Map<number, number>());

  let max = 1;
  if (counts.has(1)) {
    const freq = counts.get(1)!;
    max = freq % 2 === 0 ? freq - 1 : freq;
    counts.delete(1);
  }

  for (let num of counts.keys()) {
    let count = 1;
    while (2 <= (counts.get(num) ?? 0) && counts.has(num * num)) {
      count += 2;
      num = num * num;
    }
    max = Math.max(count, max);
  }

  return max;
}

// console.log(maximumLength([5, 4, 1, 2, 2]));

//https://leetcode.com/problems/remove-covered-intervals/?envType=daily-question&envId=2026-07-21
function removeCoveredIntervals(intervals: number[][]): number {
  const isInInterval = (a: number[], b: number[]) => {
    const [a1, a2] = a;
    const [b1, b2] = b;
    return a1 <= b1 && b2 <= a2;
  };

  // a-b 올림차순
  intervals.sort(([a1, a2], [b1, b2]) => {
    if (a1 < b1) return -1;
    if (b1 < a1) return 1;
    return b2 - a2;
  });

  const n = intervals.length;
  let left = 0;
  let removeCount = 0;

  for (let i = 1; i < n; i++) {
    while (i < n && isInInterval(intervals[left], intervals[i])) {
      removeCount++;
      i++;
    }
    left = i;
  }

  return n - removeCount;
}

// console.log(
//   removeCoveredIntervals([
//     [14041, 32641],
//     [24914, 51477],
//     [4983, 81235],
//     [62018, 77987],
//     [31523, 32192],
//     [74196, 96194],
//     [16126, 52652],
//     [59901, 67707],
//     [36502, 51366],
//     [56437, 86744],
//   ]),
// );

//https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/?envType=daily-question&envId=2026-07-16
function sumAndMultiply(s: string, queries: number[][]): number[] {
  const result: number[] = [];
  return result;
}

//https://leetcode.com/problems/sequential-digits/submissions/2068393436/?envType=daily-question&envId=2026-07-15
function sequentialDigits(low: number, high: number): number[] {
  const str = '123456789';
  const min = String(low).length;
  const max = String(high).length;

  const result: number[] = [];
  for (let size = min; size <= max; size++) {
    for (let first = 0; first < 10 - size; first++) {
      const num = Number(str.slice(first, first + size));
      if (low <= num && num <= high) {
        result.push(num);
      }
    }
  }

  return result;
}

// console.log(sequentialDigits(1000, 13000));

//https://leetcode.com/problems/count-subarrays-with-majority-element-i/?envType=daily-question&envId=2026-07-15
function countMajoritySubarrays(nums: number[], target: number): number {
  const n = nums.length;
  let result = 0;

  for (let l = 0; l < n; l++) {
    let count = 0;
    for (let r = l; r < n; r++) {
      if (nums[r] === target) count++;
      if ((r - l + 1) / 2 < count) result++;
    }
  }

  return result;
}

//https://leetcode.com/problems/maximum-ice-cream-bars/?envType=daily-question&envId=2026-07-13
function maxIceCream(costs: number[], coins: number): number {
  const freq = new Map<number, number>();
  let min = Infinity;
  let max = 1;
  for (const cost of costs) {
    freq.set(cost, (freq.get(cost) || 0) + 1);
    if (cost < min) min = cost;
    if (max < cost) max = cost;
  }

  let count = 0;
  for (let cost = min; cost <= max; cost++) {
    if (!freq.has(cost)) continue;
    const buyCount = Math.min(freq.get(cost)!, Math.floor(coins / cost));
    count += buyCount;
    coins -= buyCount * cost;
    if (coins < cost) break;
  }

  return count;
}

function largestAltitude(gain: number[]): number {
  let max = 0;
  let prefix = 0;

  for (const n of gain) {
    prefix += n;
    max = Math.max(prefix, max);
  }

  return max;
}

//https://leetcode.com/problems/partition-array-according-to-given-pivot/?envType=daily-question&envId=2026-06-18
function pivotArray(nums: number[], pivot: number): number[] {
  const left = [];
  const right = [];
  const same = [];

  for (const num of nums) {
    if (num === pivot) {
      same.push(num);
    } else if (num < pivot) {
      left.push(num);
    } else {
      right.push(num);
    }
  }

  return left.concat(right, same);
}

// console.log(pivotArray([9, 12, 5, 10, 14, 3, 10], 10));

//https://leetcode.com/problems/left-and-right-sum-differences/?envType=daily-question&envId=2026-06-18
function leftRightDifference(nums: number[]): number[] {
  let sum = nums.reduce((a, b) => a + b);
  let prefix = 0;
  return nums.reduce((acc, n, i) => {
    prefix += n;
    acc[i] = Math.abs(sum - prefix);
    sum -= n;
    return acc;
  }, Array(nums.length).fill(0));
}

// console.log(leftRightDifference([10, 4, 8, 3]));

//https://leetcode.com/problems/maximum-total-subarray-value-i/?envType=daily-question&envId=2026-06-09
function maxTotalValue(nums: number[], k: number): number {
  const n = nums.length;
  const prefixMax = Array(n).fill(0);
  const prefixMin = Array(n).fill(Infinity);
  const suffixMax = Array(n).fill(0);
  const suffixMin = Array(n).fill(Infinity);

  prefixMax[0] = nums[0];
  prefixMin[0] = nums[0];
  for (let i = 1; i < n; i++) {
    const num = nums[i];
    prefixMax[i] = Math.max(prefixMax[i - 1], num);
    prefixMin[i] = Math.min(prefixMin[i - 1], num);
  }

  suffixMax[n - 1] = nums[n - 1];
  suffixMin[n - 1] = nums[n - 1];
  for (let i = n - 2; 0 <= i; i--) {
    const num = nums[i];
    suffixMax[i] = Math.max(suffixMax[i + 1], num);
    suffixMin[i] = Math.min(suffixMin[i + 1], num);
  }

  const prefixDiffs = prefixMax.map((max, i) => max - prefixMin[i]);
  const suffixDiffs = suffixMax.map((max, i) => max - suffixMin[i]);
  const minHeap = new MyPriorityQueue<number>((a, b) => a < b);

  for (let i = 0; i < n; i++) {
    if (minHeap.size < k) {
      minHeap.push(prefixDiffs[i]);
    } else {
      if (prefixDiffs[i] > minHeap.peak!) {
        minHeap.pop();
        minHeap.push(prefixDiffs[i]);
      }
    }
  }

  for (let i = 0; i < n; i++) {
    if (minHeap.size < k) {
      minHeap.push(suffixDiffs[i]);
    } else {
      if (suffixDiffs[i] > minHeap.peak!) {
        minHeap.pop();
        minHeap.push(suffixDiffs[i]);
      }
    }
  }

  return minHeap.data.reduce((a, b) => a + b, 0);
}

// console.log(maxTotalValue([4, 2, 5, 1], 3));

function totalWaviness(num1: number, num2: number): number {
  let count = 0;

  for (let i = num1; i <= num2; i++) {
    if (i < 100) continue;
    const num = i.toString();
    for (let j = 1; j < num.length - 1; j++) {
      if (
        (num[j - 1] < num[j] && num[j + 1] < num[j]) ||
        (num[j] < num[j - 1] && num[j] < num[j + 1])
      ) {
        count++;
      }
    }
  }

  return count;
}

function earliestFinishTime(
  landStartTime: number[],
  landDuration: number[],
  waterStartTime: number[],
  waterDuration: number[],
): number {
  const getMinEndTime = (startTime: number[], durationTime: number[]) => {
    let minTime = Infinity;

    for (let i = 0; i < startTime.length; i++) {
      minTime = Math.min(minTime, startTime[i] + durationTime[i]);
    }

    return minTime;
  };

  const calcMinTime = (
    endTime: number,
    startTime: number[],
    durationTime: number[],
  ) => {
    for (let i = 0; i < startTime.length; i++) {
      if (startTime[i] <= endTime) {
        min = Math.min(min, endTime + durationTime[i]);
      } else {
        min = Math.min(min, startTime[i] + durationTime[i]);
      }
    }
  };

  // land를 먼저 시작할때 가장 빨리 끝나는 land타임엔드 시간을 찾는다.
  let min = Infinity;
  calcMinTime(
    getMinEndTime(landStartTime, landDuration),
    waterStartTime,
    waterDuration,
  );

  calcMinTime(
    getMinEndTime(waterStartTime, waterDuration),
    landStartTime,
    landDuration,
  );

  return min;
}

// console.log(earliestFinishTime([94, 46], [59, 97], [7], [13]));

//https://leetcode.com/problems/longest-balanced-substring-ii/?envType=daily-question&envId=2026-06-01
function longestBalanced(s: string): number {
  // a b c로만 구성되어 있음.
  return 1;
}

// console.log(longestBalanced('baacc'));

//https://leetcode.com/problems/destroying-asteroids/?envType=daily-question&envId=2026-06-01
function asteroidsDestroyed(mass: number, asteroids: number[]): boolean {
  asteroids.sort((a, b) => a - b);

  for (const asteroid of asteroids) {
    if (mass < asteroid) {
      return false;
    }
    mass += asteroid;
  }

  return true;
}

//https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/?envType=daily-question&envId=2026-06-01
function minimumCost(cost: number[]): number {
  cost.sort((a, b) => b - a);
  let total = cost.reduce((a, b) => a + b);

  for (let i = 2; i < cost.length; i += 3) {
    total -= cost[i];
  }

  return total;
}

// console.log(minimumCost([6, 5, 7, 9, 2, 2]));

//https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/?envType=daily-question&envId=2026-05-29
function check(nums: number[]): boolean {
  const n = nums.length;
  let breaks = 0;

  for (let i = 0; i < n; i++) {
    if (nums[i] > nums[(i + 1) % n]) {
      breaks++;
    }
  }

  return breaks <= 1;
}

// console.log(check([6, 10, 6]));

//https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/?envType=daily-question&envId=2026-05-29
function minElement(nums: number[]): number {
  const getSumOfNum = (num: number) => {
    let sum = 0;
    while (0 < num) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }

    return sum;
  };

  return nums.reduce(
    (result, num) => Math.min(result, getSumOfNum(num)),
    Infinity,
  );
}

// console.log(minElement([]));

// https://leetcode.com/problems/jump-game-iii/description/?envType=daily-question&envId=2026-05-27
function canReach1(arr: number[], start: number): boolean {
  const canMove = (i: number) => 0 <= i && i < n;

  if (arr[start] === 0) return true;

  const n = arr.length;
  const visited = Array(n).fill(false);
  const queue: number[] = [start];
  let head = 0;
  visited[start] = true;

  while (head < queue.length) {
    const current = queue[head];
    head++;

    for (const next of [current + arr[current], current - arr[current]]) {
      if (!canMove(next) || visited[next]) continue;
      if (arr[next] === 0) return true;

      visited[next] = true;
      queue.push(next);
    }
  }

  return false;
}

// console.log(canReach1([4, 2, 3, 0, 3, 1, 2], 5));

//https://leetcode.com/problems/count-the-number-of-special-characters-ii/?envType=daily-question&envId=2026-05-27
function numberOfSpecialChars(word: string): number {
  const lower = Array(26).fill(Infinity);
  const upper = Array(26).fill(-Infinity);

  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    if ('a' <= char && char <= 'z') {
      const code = char.charCodeAt(0) - 97;
      lower[code] = i;
    } else {
      // 대문자 케이스는 첫번째로
      const code = char.charCodeAt(0) - 65;
      if (upper[code] === -Infinity) upper[code] = i;
    }
  }

  let count = 0;
  for (let i = 0; i < 26; i++) {
    const low = lower[i];
    const up = upper[i];
    if (low < up) count++;
  }

  return count;
}

// console.log(numberOfSpecialChars('AbBCab'));

//https://leetcode.com/problems/jump-game-vii/?envType=daily-question&envId=2026-05-26
function canReach(s: string, minJump: number, maxJump: number): boolean {
  const n = s.length;

  if (s[n - 1] === '1') return false;

  const queue = [0];
  let head = 0;
  let last: number = 0;

  while (head < queue.length) {
    const current = queue[head]!;
    head++;

    const min = Math.max(last + 1, current + minJump);
    const max = Math.min(current + maxJump, n - 1);

    for (let next = min; next <= max; next++) {
      if (next === n - 1) return true;
      if (s[next] === '0') queue.push(next);
    }

    last = Math.max(last, max);
  }

  return false;
}

// console.log(canReach('0000000000', 1, 1));

//https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/?envType=daily-question&envId=2026-05-21
function longestCommonPrefix(arr1: number[], arr2: number[]): number {
  const setPrefixes = (num: number, set: Set<number>) => {
    while (0 < num) {
      set.add(num);
      num = Math.floor(num / 10);
    }
  };

  const set1 = new Set<number>();
  arr1.forEach((n) => {
    setPrefixes(n, set1);
  });

  const set2 = new Set<number>();
  arr2.forEach((n) => {
    setPrefixes(n, set2);
  });

  let max = 0;
  for (const number of set1) {
    if (set2.has(number)) {
      max = Math.max(max, number.toString().length);
    }
  }

  return max;
}

// console.log(longestCommonPrefix([10], [17, 11]));

// https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/?envType=daily-question&envId=2026-05-20
function findThePrefixCommonArray(A: number[], B: number[]): number[] {
  const size = A.length;
  const C = Array(size).fill(0);
  const set = new Set(A);

  for (let i = size - 1; 0 <= i; i--) {
    C[i] = set.size;
    if (set.has(A[i])) set.delete(A[i]);
    if (set.has(B[i])) set.delete(B[i]);
  }

  return C;
}

// console.log(findThePrefixCommonArray([2, 3, 1], [3, 1, 2]));

function getCommon(nums1: number[], nums2: number[]): number {
  const nums1Set = new Set(nums1);

  for (const num of nums2) {
    if (nums1Set.has(num)) {
      return num;
    }
  }

  return -1;
}

//https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/?envType=daily-question&envId=2026-05-19
/**
 * 두개의 포인트  left, right를 이용하여 이진 탐색을 수행한다. mid 포인트를 계산하여, mid와 right의 값을 비교한다.
 * nums[mid] > nums[right]인 경우, 최소값은 mid 오른쪽에 존재하므로 left를 mid + 1로 이동한다.
 * nums[mid] < nums[right]인 경우, 최소값은 mid 왼쪽에 존재하므로 right를 mid로 이동한다.
 * nums[mid] === nums[right]인 경우, right를 하나 줄여서 중복을 제거한다.
 */

function findMin1(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else if (nums[mid] < nums[right]) {
      right = mid;
    } else {
      right--;
    }
  }

  return nums[left];
}

// console.log(findMin1([1, 3, 5]));

//https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/?envType=daily-question&envId=2026-05-15
function findMin(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[right] < nums[mid]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left];
}

// console.log(findMin([4, 5, 6, 7, 0, 1, 2]));
// console.log(findMin([2, 1]));

//https://leetcode.com/problems/check-if-array-is-good/?envType=daily-question&envId=2026-05-14
function isGood(nums: number[]): boolean {
  const max = Math.max(...nums);

  if (max + 1 !== nums.length) {
    return false;
  }

  const numsMap = new Map<number, number>();
  for (const num of nums) {
    numsMap.set(num, (numsMap.get(num) ?? 0) + 1);
  }

  for (let i = 1; i < max; i++) {
    if (numsMap.get(i)! !== 1) return false;
  }

  return numsMap.get(max) === 2;
}

// console.log(isGood([3, 4, 4, 1, 2, 1]));

//https://leetcode.com/problems/delete-columns-to-make-sorted-ii/?envType=daily-question&envId=2026-05-13
function minDeletionSize(strs: string[]): number {
  const n = strs.length;
  const m = strs[0].length;
  // n-1인 이유는 마지막 행은 비교할 필요가 없기 때문이다. 마지막 행은 항상 정렬되어 있다고 간주할 수 있다.
  const sorted = Array(n - 1).fill(false);

  let res = 0;
  for (let c = 0; c < m; c++) {
    let needDelete = false;

    for (let r = 0; r < n - 1; r++) {
      if (!sorted[r] && strs[r + 1][c] < strs[r][c]) {
        needDelete = true;
        break;
      }
    }

    if (needDelete) {
      res++;
      continue;
    }

    for (let r = 0; r < n - 1; r++) {
      if (!sorted[r] && strs[r][c] < strs[r + 1][c]) {
        sorted[r] = true;
      }
    }
  }

  return res;
}

// console.log(minDeletionSize(['zyx', 'wvu', 'tsr']));

/**
 * 정렬을 하는이유? : 각 작업의 실제 에너지 소모량과 최소 에너지 요구량의 차이를 기준으로 내림차순 정렬을 한다. 이렇게 하면, 가장 큰 차이를 가진 작업부터 처리하게 된다.
 * 이렇게 정렬하는 이유는, 가장 큰 차이를 가진 작업을 먼저 처리함으로써, 초기 에너지가 부족한 경우에도 최소한의 에너지로 작업을 완료할 수 있도록 하기 위함이다. 만약 작은 차이를 가진 작업부터 처리한다면, 초기 에너지가 부족할 때 큰 차이를 가진 작업을 처리할 수 없게 되어 전체적으로 더 많은 에너지가 필요하게 될 수 있다.
 * 작업을 처리할 때마다, 현재 에너지에서 실제 에너지 소모량을 더해주고, 최소 에너지 요구량과 비교하여 초기 에너지를 업데이트한다. 이렇게 하면, 각 작업을 처리할 때 필요한 최소 초기 에너지를 계산할 수 있다.
 */
//https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/?envType=daily-question&envId=2026-05-12
function minimumEffort(tasks: number[][]): number {
  tasks.sort((a, b) => b[1] - b[0] - (a[1] - a[0]));
  let totalEnergy = 0;
  let currentEnergy = 0;

  for (const [actual, minimum] of tasks) {
    totalEnergy = Math.max(totalEnergy, currentEnergy + minimum);
    currentEnergy += actual;
  }

  return totalEnergy;
}

// console.log(
//   minimumEffort([
//     [1, 2],
//     [2, 4],
//     [4, 8],
//   ]),
// );

//https://leetcode.com/problems/separate-the-digits-in-an-array/?envType=daily-question&envId=2026-05-11
function separateDigits(nums: number[]): number[] {
  const getNums = (num: number) => {
    const nums: number[] = [];
    let remain = num;

    while (0 < remain) {
      nums.push(remain % 10);
      remain = Math.floor(remain / 10);
    }

    return nums.reverse();
  };

  const result: number[] = [];
  for (const num of nums) {
    result.push(...getNums(num));
  }

  return result;
}

// console.log(separateDigits([]));

// //https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/?envType=daily-question&envId=2026-05-07
// function maximumProfit(prices: number[], k: number): number {}

//https://leetcode.com/problems/sum-of-distances/?envType=daily-question&envId=2026-04-23
function distance(nums: number[]): number[] {
  const numsMap = new Map<number, number[]>();
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (!numsMap.has(num)) {
      numsMap.set(num, [0]);
    }
    numsMap.get(num)!.push(numsMap.get(num)!.at(-1)! + i);
  }

  const idxOfNums = new Map<number, number>(
    Array.from(numsMap.keys()).map((num) => [num, 0]),
  );

  const result: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];

    if (numsMap.get(num)!.length === 2) {
      result.push(0);
      continue;
    }

    const prefix = numsMap.get(num)!;
    const currentIdx = idxOfNums.get(num)!;

    const left = currentIdx * i - prefix[currentIdx];

    const right =
      prefix.at(-1)! -
      prefix[currentIdx] -
      (prefix.length - 1 - currentIdx) * i;

    result.push(left + right);
    idxOfNums.set(num, currentIdx + 1);
  }

  return result;
}

// console.log(distance([1, 3, 1, 1, 2]));

//https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/?envType=daily-question&envId=2026-04-21
function minimumHammingDistance(
  source: number[],
  target: number[],
  allowedSwaps: number[][],
): number {
  const graph = allowedSwaps.reduce((acc, [node1, node2]) => {
    if (!acc.has(node1)) acc.set(node1, []);
    if (!acc.has(node2)) acc.set(node2, []);
    acc.get(node1)!.push(node2);
    acc.get(node2)!.push(node1);
    return acc;
  }, new Map<number, number[]>());

  const size = source.length;

  const bfs = (s: number, t: number) => {
    const visited = new Set<number>();
    const q = [s];
    visited.add(s);

    while (q.length) {
      const node = q.shift()!;

      for (const nextNode of graph.get(node) ?? []) {
        if (source[nextNode] === t && !fixed.has(nextNode)) return nextNode;
        if (!visited.has(nextNode)) {
          q.push(nextNode);
          visited.add(nextNode);
        }
      }
    }

    return -1;
  };

  // 여기서 유니온 파인드 개념
  // 해당 노드에서 갈 수 있는 노드들을 미리 구한다.
  console.log(graph);

  const fixed = new Set<number>();
  for (let i = 0; i < size; i++) {
    // 확정
    if (source[i] === target[i]) {
      fixed.add(i);
      continue;
    }

    const swapIndex = bfs(i, target[i]);

    if (swapIndex !== -1) {
      fixed.add(i);
      [source[i], source[swapIndex]] = [source[swapIndex], source[i]];
    }
  }

  return size - fixed.size;
}

// console.log(
//   minimumHammingDistance(
//     [5, 1, 2, 4, 3],
//     [1, 5, 4, 2, 3],
//     [
//       [0, 4],
//       [4, 2],
//       [1, 3],
//       [1, 4],
//     ],
//   ),
// );

//https://leetcode.com/problems/two-furthest-houses-with-different-colors/?envType=daily-question&envId=2026-04-20
function maxDistance1(colors: number[]): number {
  const numsMap = new Map<number, [number, number]>();

  for (let i = 0; i < colors.length; i++) {
    const color = colors[i];

    if (!numsMap.has(color)) {
      numsMap.set(color, [i, i]);
      continue;
    }

    numsMap.get(color)![1] = i;
  }

  let max = 0;
  for (const [color, [start, end]] of numsMap) {
    for (let i = colors.length - 1; start < i; i--) {
      if (colors[i] !== color) {
        max = Math.max(max, i - start);
        break;
      }
    }

    for (let i = 0; i < end; i++) {
      if (colors[i] !== color) {
        max = Math.max(max, end - i);
        break;
      }
    }
  }

  return max;
}

// console.log(maxDistance1([1, 8, 3, 8, 3]));

//https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/?envType=daily-question&envId=2026-04-19
function maxDistance(nums1: number[], nums2: number[]): number {
  const size = nums2.length;
  let max = 0;
  let j = 0;

  for (let i = 0; i < nums1.length; i++) {
    const num1 = nums1[i];

    while (j < i && j < size) {
      if (j === size - 1) break;
      j++;
    }

    while (num1 <= nums2[j] && j < size) {
      max = Math.max(max, j - i);
      if (j === size - 1) break;
      j++;
    }
  }

  return max;
}

// console.log(maxDistance([30, 29, 19, 5], [25, 25, 25, 25, 25]));

function minMirrorPairDistance(nums: number[]): number {
  const reverse = (num: number) => {
    let result = 0;
    let division = num;

    while (0 < division) {
      const last = division % 10;
      division = Math.floor(division / 10);
      result = result * 10 + last;
    }

    return result;
  };

  const map = new Map<number, number>();
  let result = Infinity;
  for (let i = nums.length - 1; 0 <= i; i--) {
    const reverseNum = reverse(nums[i]);

    if (map.has(reverseNum)) {
      result = Math.min(result, map.get(reverseNum)! - i);
    }

    map.set(nums[i], i);
  }

  return result === Infinity ? -1 : result;
}

// console.log(minMirrorPairDistance([120, 21]));

//https://leetcode.com/problems/closest-equal-element-queries/solutions/7932156/solved-using-binary-search-and-hash-map-46v3v/?envType=daily-question&envId=2026-04-16
function solveQueries(nums: number[], queries: number[]): number[] {
  const bs = (arr: number[], target: number) => {
    let left = 0;
    let right = arr.length;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (target === arr[mid]) {
        return mid;
      }

      if (target < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }

    return 0;
  };

  const size = nums.length;
  const numsMap = queries.reduce((acc, index) => {
    acc.set(nums[index], []);
    return acc;
  }, new Map<number, number[]>());

  for (let i = 0; i < size; i++) {
    const num = nums[i];
    if (numsMap.has(num)) {
      numsMap.get(num)!.push(i);
    }
  }

  let result: number[] = [];

  for (const query of queries) {
    const num = nums[query];
    let pos = numsMap.get(num)!;

    if (pos.length < 2) {
      result.push(-1);
      continue;
    }

    let min = Infinity;
    const index = bs(pos, query);
    const x = pos[index];

    // 좌측이랑 거리
    if (index === 0) {
      min = Math.min(x + size - pos[pos.length - 1]);
    } else {
      min = Math.min(x - pos[index - 1]);
    }

    // 우측이랑 거리
    if (index === pos.length - 1) {
      min = Math.min(min, Math.abs(pos[0] + size - x));
    } else {
      min = Math.min(min, pos[index + 1] - x);
    }

    result.push(min);
  }

  return result;
}

// console.log(solveQueries([1, 3, 1, 4, 1, 3, 2], [0, 3, 5]));

function minNumberOfSeconds(
  mountainHeight: number,
  workerTimes: number[],
): number {
  const maxT: number = Math.max(...workerTimes);
  const n: number = workerTimes.length;
  const v: number = Math.ceil(mountainHeight / n);

  let start: number = 0;
  let end: number = (maxT * v * (v + 1)) / 2;
  let res: number = end;

  while (start <= end) {
    let mid: number = Math.floor(start + (end - start) / 2);
    let totalHeight: number = 0;

    for (const t of workerTimes) {
      const x: number = Math.floor((-1 + Math.sqrt(1 + (8 * mid) / t)) / 2);
      totalHeight += x;
      if (totalHeight >= mountainHeight) break;
    }

    if (totalHeight >= mountainHeight) {
      res = mid;
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }
  return res;
}

// console.log(minNumberOfSeconds(10, [3, 2, 2, 4]));

function countPalindromicSubsequence(s: string): number {
  const chars = new Set(s);

  let result = 0;
  for (const c of chars) {
    const left = s.indexOf(c);
    const right = s.lastIndexOf(c);

    if (left !== right) {
      result += new Set(s.slice(left + 1, right)).size;
    }
  }

  return result;
}

// console.log(countPalindromicSubsequence('aabca'));

//https://leetcode.com/problems/minimum-distance-to-the-target-element/?envType=daily-question&envId=2026-04-13
function getMinDistance(nums: number[], target: number, start: number): number {
  let result = Infinity;

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];

    if (num === target) {
      const dist = Math.abs(i - start);
      result = Math.min(result, dist);
    }
  }

  return result;
}

// console.log(getMinDistance([1, 1, 1, 1, 1], 1, 1));

function minSubarray(nums: number[], p: number): number {
  const total = nums.reduce((a, b) => a + b);

  const mods = Array(p).fill(-1);
  mods[0] = 0;

  let prefix = 0;

  for (let i = 0; i < nums.length; i++) {
    const n = nums[i];
    prefix += n;
    console.log('test', prefix % p);
  }

  return 1;
}

// console.log(minSubarray([6, 4, 5, 1, 5], 5));

/**
 * https://leetcode.com/problems/subarray-sums-divisible-by-k/
 * 현재까지의 누적 합을 K로 나눈 나머지"가 "과거의 어떤 시점에서의 누적 합을 K로 나눈 나머지"와 같다면,
 * 그 두 지점 사이의 부분 배열의 합은 K로 나누어 떨어진다.
 * 현재 누적 합 % K == 과거 누적 합 % K 를 만족하는 이유는 누적 합이 K로 나누어 떨어지는 경우, 즉 누적 합 % K == 0인 경우를 생각해보면
 * 이 때는 현재 누적 합과 과거 누적 합이 모두 K로 나누어 떨어지는 경우가 된다.
 * 두 누적합의 구간을 구할 때 현재 누적합에서 과거 누적합을 뺀다. 이때 나머지는 서로 상쇄되어 없어지기 때문에 결과적으로 그 구간의 합이 K로 나누어 떨어지는 경우가 된다.
 */

function subarraysDivByK(nums: number[], k: number): number {
  const mods = Array(k).fill(0);
  mods[0] = 1;

  let result = 0;
  let prefix = 0;
  for (const num of nums) {
    prefix += num;
    const mod = ((prefix % k) + k) % k;
    result += mods[mod];
    mods[mod]++;
  }

  return result;
}

// console.log(subarraysDivByK([4, 5, 0, -2, -3, 1], 5));

/**
 * https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/?envType=daily-question&envId=2026-04-10
 * (현재까지 확인한 원소의 개수) % k == (이전에 뺐던 지점의 원소 개수) % k 는 두 지점 사이의 원소 개수가 k의 배수임을 의미한다.
 * 따라서, 현재까지의 누적 합에서 나머지가 같은 이전 누적 합을 빼면, 그 사이의 원소 개수가 k의 배수인 부분 배열의 합을 구할 수 있다.
 * 이때, 나머지가 같은 이전 누적 합들 중 가장 작은 값(최솟값)을 빼야 최대 합을 얻을 수 있다.
 * 이유는, 누적 합에서 더 작은 값을 빼면 더 큰 결과가 나오기 때문이다.
 * 따라서, 나머지가 같은 이전 누적 합들 중 가장 작은 값(최솟값)을 저장하면서 탐색해야 한다.
 */
function maxSubarraySum(nums: number[], k: number): number {
  const mindMods = Array.from({ length: k }, () => Infinity);
  mindMods[0] = 0;
  let result = -Infinity;
  let prefixSum = 0;

  for (let i = 0; i < nums.length; i++) {
    prefixSum += nums[i];
    const mod = (i + 1) % k;

    if (mindMods[mod] !== Infinity) {
      result = Math.max(result, prefixSum - mindMods[mod]);
    }

    mindMods[mod] = Math.min(mindMods[mod], prefixSum);
  }

  return result;
}

// console.log(maxSubarraySum([-5, 1, 2, -3, 4, 1, 2], 3));

//https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/description/?envType=daily-question&envId=2026-04-10
function minimumDistance(nums: number[]): number {
  const map = new Map<number, number[]>();
  for (let i = 0; i < nums.length; i++) {
    const n = nums[i];

    if (!map.has(n)) {
      map.set(n, []);
    }

    map.get(n)!.push(i);
  }

  const sumOfNum = (v1: number, v2: number) => {
    return Math.abs(v1 - v2);
  };

  let result = Infinity;
  for (const [k, value] of map) {
    const size = value.length;
    if (size < 3) continue;

    for (let i = 0; i < size - 2; i++) {
      const sum =
        sumOfNum(value[i], value[i + 1]) +
        sumOfNum(value[i], value[i + 2]) +
        sumOfNum(value[i + 1], value[i + 2]);
      result = Math.min(result, sum);
    }
  }

  return result === Infinity ? -1 : result;
}

// console.log(minimumDistance([1, 1, 2, 3, 2, 1, 2]));

//https://leetcode.com/problems/number-of-substrings-with-only-1s/?envType=daily-question&envId=2026-04-09
function numSub(s: string): number {
  const mod = Math.pow(10, 9) + 7;

  const getLenCount = (len: number) => {
    return (len * (len + 1)) / 2;
  };

  let result = 0;
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (char === '0') {
      result += getLenCount(count);
      count = 0;
    } else {
      count++;
    }
  }

  result += getLenCount(count);
  return result % mod;
}

// console.log(numSub('0110111'));

//https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/
function maxScoreIndices(nums: number[]): number[] {
  let leftZero = 0;
  let rightOne = nums.reduce((acc, v) => acc + v);
  let result: number[] = [0];
  let max = leftZero + rightOne;

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (num === 0) {
      leftZero++;
    } else {
      rightOne--;
    }

    if (max === leftZero + rightOne) {
      result.push(i + 1);
    }

    if (max < leftZero + rightOne) {
      max = leftZero + rightOne;
      result = [i + 1];
    }
  }

  return result;
}

// console.log(maxScoreIndices([0, 0, 0]));

/**
 * https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/
 * 배열은 무한하므로, target 안에는 nums의 총합이 포함될 수 있다.
 * K(반복횟수) = target / totalSum
 * remain(남은 타겟, 실제 구해야하는 값) = target % totalSum
 * 이로써 전체 길이 중 k * n (n은 배열의 길이) 만큼은 이미 확보된 상태가 되며, 무한 배열 내에서 합이 rem이 되는 가장 짧은 부분 배열의 길이만 찾으면 된다.
 *
 * 2배 길이 배열을 탐색하는 이유?
 * 찾고자 하는 합인 remain은 항상 total_sum보다 작기 때문에, 이 합을 만드는 부분 배열의 길이는 nums의 길이 n을 넘을 수 없다.
 * 하지만 무한 배열의 특성상, 배열의 끝부분부터 다시 처음 부분으로 이어지는 형태(Wrap-around)로 부분 배열이 형성될 수 있다.
 * 이를 포착하기 위해서는 nums의 길이 n을 넘어서는 탐색이 필요하다. 따라서, 2n 길이의 배열을 탐색함으로써, wrap-around 형태의 부분 배열도 고려할 수 있게 된다.
 */

function minSizeSubarray(nums: number[], target: number): number {
  const n = nums.length;
  const totalSum = nums.reduce((a, b) => a + b);
  const k = Math.floor(target / totalSum);
  const remain = target % totalSum;

  let left = 0;
  let sum = 0;
  let size = Infinity;
  for (let right = 0; right < n * 2; right++) {
    sum += nums[right % n];

    while (remain < sum && left <= right) {
      sum -= nums[left % n];
      left++;
    }

    if (remain === sum) {
      size = Math.min(size, right - left + 1);
    }
  }

  return size === Infinity ? -1 : size + k * n;
}

// console.log(minSizeSubarray([1, 1, 1, 2, 3], 4));

//https://leetcode.com/problems/alternating-groups-i/
function numberOfAlternatingGroups(colors: number[]): number {
  const first = colors[0];
  const last = colors[colors.length - 1];
  const arr = [last, ...colors, first];

  let count = 0;
  for (let i = 1; i < arr.length - 1; i++) {
    const myColor = arr[i];
    if (myColor !== arr[i - 1] && myColor !== arr[i + 1]) count++;
  }

  return count;
}

// console.log(numberOfAlternatingGroups([0, 1, 0, 0, 1]));

//https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/?envType=daily-question&envId=2026-04-02
function maximumAmount(coins: number[][]): number {
  const n = coins.length;
  const m = coins[0].length;
  const dp = Array.from({ length: n }, () =>
    Array.from({ length: m }, (): number[] => [
      -Infinity,
      -Infinity,
      -Infinity,
    ]),
  );

  const start = coins[0][0];
  dp[0][0][0] = start;

  if (start < 0) {
    dp[0][0][1] = 0;
  }

  for (let i = 1; i < n; i++) {
    const num = coins[i][0];
    const prev = dp[i - 1][0].slice();

    for (let k = 0; k <= 2; k++) {
      dp[i][0][k] = Math.max(dp[i][0][k], prev[k] + num);

      if (num < 0 && 0 < k) {
        dp[i][0][k] = Math.max(dp[i][0][k], prev[k - 1]);
      }
    }
  }

  for (let i = 1; i < m; i++) {
    const num = coins[0][i];
    const prev = dp[0][i - 1].slice();

    for (let k = 0; k <= 2; k++) {
      dp[0][i][k] = Math.max(dp[0][i][k], prev[k] + num);

      if (num < 0 && 0 < k) {
        dp[0][i][k] = Math.max(dp[0][i][k], prev[k - 1]);
      }
    }
  }

  for (let i = 1; i < n; i++) {
    for (let j = 1; j < m; j++) {
      const num = coins[i][j];
      const up = dp[i - 1][j].slice();
      const left = dp[i][j - 1].slice();

      for (let k = 0; k <= 2; k++) {
        dp[i][j][k] = Math.max(dp[i][j][k], up[k] + num, left[k] + num);

        if (num < 0 && 0 < k) {
          dp[i][j][k] = Math.max(dp[i][j][k], up[k - 1], left[k - 1]);
        }
      }
    }
  }

  return Math.max(...dp[n - 1][m - 1]);
}

// console.log(
//   maximumAmount([
//     [-16, 4, 1, -1],
//     [11, 9, 3, 3],
//     [-6, 17, -19, 9],
//     [14, -17, -19, -13],
//   ]),
// );

//https://leetcode.com/problems/greatest-sum-divisible-by-three/?envType=daily-question&envId=2026-04-01
function maxSumDivThree(nums: number[]): number {
  const dp: number[] = [0, 0, 0];

  for (const num of nums) {
    const prev = dp.slice();
    for (const v of prev) {
      const sum = num + v;
      dp[sum % 3] = Math.max(dp[sum % 3], sum);
    }
  }

  return dp[0];
}

// console.log(maxSumDivThree([3, 6, 5, 1, 8]));

//https://leetcode.com/problems/construct-product-matrix/?envType=daily-question&envId=2026-03-31
function constructProductMatrix(grid: number[][]): number[][] {
  const n = grid.length;
  const m = grid[0].length;
  const mod = 12345;
  const dp = Array.from({ length: n }, () => Array(m).fill(0));

  let total = 1;
  for (let i = n - 1; 0 <= i; i--) {
    for (let j = m - 1; 0 <= j; j--) {
      dp[i][j] = total;
      total = (total * grid[i][j]) % mod;
    }
  }

  total = 1;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      dp[i][j] = (dp[i][j] * total) % mod;
      total = (total * grid[i][j]) % mod;
    }
  }

  return dp;
}

//https://leetcode.com/problems/equal-sum-grid-partition-i/?envType=daily-question&envId=2026-03-25
function canPartitionGrid(grid: number[][]): boolean {
  const n = grid.length;
  const m = grid[0].length;
  const total = grid.reduce((acc, row) => {
    return acc + row.reduce((a, b) => a + b);
  }, 0);

  const makeTotalNums = () => {
    return grid.reduce((acc, row) => {
      row.forEach((n) => {
        acc.set(n, 1 + (acc.get(n) ?? 0));
      });
      return acc;
    }, new Map<number, number>());
  };

  const canRowPartition = () => {
    const leftNums = new Map<number, number>();
    const rightNums = makeTotalNums();

    let rightSum = total;
    let sum = 0;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < m; j++) {
        const n = grid[i][j];
        sum += n;
        rightSum -= n;
        leftNums.set(n, (leftNums.get(n) ?? 0) + 1);
        rightNums.set(n, rightNums.get(n)! - 1);
        if (rightNums.get(n) === 0) rightNums.delete(n);
      }

      if (sum === rightSum) return true;

      if (sum < rightSum) {
        const splitNum = rightSum - sum;
        if (rightNums.has(splitNum)) {
          return true;
        }
      }

      if (rightSum < sum) {
        const splitNum = sum - rightSum;
        if (leftNums.has(splitNum)) {
          return true;
        }
      }
    }
    return false;
  };

  const canColPartition = () => {
    const leftNums = new Map<number, number>();
    const rightNums = makeTotalNums();

    let rightSum = total;
    let sum = 0;

    for (let j = 0; j < m - 1; j++) {
      for (let i = 0; i < n; i++) {
        const n = grid[i][j];

        sum += n;
        rightSum -= n;
        leftNums.set(n, (leftNums.get(n) ?? 0) + 1);
        rightNums.set(n, rightNums.get(n)! - 1);
        if (rightNums.get(n) === 0) rightNums.delete(n);
      }

      if (sum === rightSum) return true;

      if (sum < rightSum) {
        const splitNum = rightSum - sum;
        if (rightNums.has(splitNum)) {
          return true;
        }
      }

      if (rightSum < sum) {
        const splitNum = sum - rightSum;
        if (leftNums.has(splitNum)) {
          return true;
        }
      }
    }

    return false;
  };

  return canRowPartition() || canColPartition();
}

// console.log(
//   canPartitionGrid([
//     [1, 2, 4], // 7
//     [2, 3, 5], // 10
//   ]),
// );

//https://leetcode.com/problems/successful-pairs-of-spells-and-potions/?envType=daily-question&envId=2026-02-25
function successfulPairs(spells: number[], potions: number[], success: number) {
  const bs = (spell: number) => {
    const target = Math.ceil(success / spell);

    if (potions[potions.length - 1] < target) {
      return 0;
    }

    if (target <= potions[0]) {
      return potions.length;
    }

    let left = 1;
    let right = potions.length - 2;
    let result = potions.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (target <= potions[mid]) {
        result = mid;
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }

    return potions.length - result;
  };

  potions.sort((a, b) => a - b);
  const result = new Uint32Array(spells.length);

  for (let i = 0; i < spells.length; i++) {
    result[i] = bs(spells[i]);
  }

  return result;
}

// console.log(successfulPairs([1, 2, 3, 4, 5, 6, 7], [1, 2, 3, 4, 5, 6, 7], 25));

//https://leetcode.com/problems/maximum-total-damage-with-spell-casting/?envType=daily-question&envId=2026-02-21
function maximumTotalDamage(power: number[]): number {
  const n = power.length;
  power.sort((a, b) => a - b);
  return 1;
}

// console.log(maximumTotalDamage([7, 1, 6, 6]));

//https://leetcode.com/problems/water-bottles-ii/?envType=daily-question&envId=2026-02-20
function maxBottlesDrunk(numBottles: number, numExchange: number): number {
  let result = 0;
  let empty = 0;
  while (0 < numBottles) {
    result += numBottles;
    empty += numBottles;
    numBottles = 0;

    if (numExchange <= empty) {
      empty -= numExchange;
      numBottles++;
      numExchange++;
    }
  }

  return result;
}

// console.log(maxBottlesDrunk(13, 6));

//https://leetcode.com/problems/find-triangular-sum-of-an-array/?envType=daily-question&envId=2026-02-20
function triangularSum(nums: number[]): number {
  let size = nums.length;
  while (1 < size) {
    for (let i = 0; i < size - 1; i++) {
      nums[i] = (nums[i] + nums[i + 1]) % 10;
    }
    size--;
  }
  return nums[0];
}

// console.log(triangularSum([1, 2, 3, 4, 5]));

//https://leetcode.com/problems/triangle/submissions/1924198333/?envType=daily-question&envId=2026-02-19
function minimumTotal(triangle: number[][]): number {
  const n = triangle.length;
  const dp = Array.from({ length: n }, (_, i): number[] => triangle[i].slice());

  for (let i = n - 2; 0 <= i; i--) {
    for (let j = 0; j <= i; j++) {
      const left = dp[i + 1][j];
      const right = dp[i + 1][j + 1];
      dp[i][j] += Math.min(left, right);
    }
  }

  return dp[0][0];
}

// console.log(minimumTotal([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]));
/**
 * 두 변 중 짧은 합이 가장 긴 변보다 커야한다. a + b > c
 * 정렬된 배열에서 가장 긴 변이 가장 뒤에 오도록 정렬한 후, 가장 긴 변을 고정하고 나머지 두 변을 투 포인터로 탐색하는 방식으로 구현할 수 있다.
 */
//https://leetcode.com/problems/valid-triangle-number/description/?envType=daily-question&envId=2026-02-19
function triangleNumber(nums: number[]): number {
  nums.sort((a, b) => a - b);
  let result = 0;

  for (let k = nums.length - 1; 2 <= k; k--) {
    const max = nums[k];
    let l = 0;
    let r = k - 1;
    while (l < r) {
      if (max < nums[l] + nums[r]) {
        result += r - l;
        r--;
      } else {
        l++;
      }
    }
  }
  return result;
}

// console.log(triangleNumber([1, 2, 3, 4, 2]));
