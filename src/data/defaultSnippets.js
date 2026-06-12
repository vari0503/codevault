export const defaultSnippets = [
  {
    id: 1,
    title: "Binary Search",
    lang: "python",
    tags: ["dsa", "searching", "algorithms"],
    code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

# Example usage
arr = [1, 3, 5, 7, 9, 11]
print(binary_search(arr, 7))  # Output: 3`,
  },
  {
    id: 2,
    title: "Debounce Function",
    lang: "javascript",
    tags: ["utility", "performance", "events"],
    code: `function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Usage
const onResize = debounce(() => {
  console.log('Resized!');
}, 500);

window.addEventListener('resize', onResize);`,
  },
  {
    id: 3,
    title: "Linked List in Java",
    lang: "java",
    tags: ["dsa", "linked-list", "oop"],
    code: `class ListNode {
    int val;
    ListNode next;

    ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

class LinkedList {
    ListNode head;

    void append(int val) {
        if (head == null) {
            head = new ListNode(val);
            return;
        }
        ListNode cur = head;
        while (cur.next != null) cur = cur.next;
        cur.next = new ListNode(val);
    }

    void print() {
        ListNode cur = head;
        while (cur != null) {
            System.out.print(cur.val + " -> ");
            cur = cur.next;
        }
        System.out.println("null");
    }
}`,
  },
  {
    id: 4,
    title: "SQL — Find Duplicates",
    lang: "sql",
    tags: ["database", "query", "interview"],
    code: `-- Find duplicate emails in a users table
SELECT email, COUNT(*) AS count
FROM users
GROUP BY email
HAVING COUNT(*) > 1
ORDER BY count DESC;`,
  },
  {
    id: 5,
    title: "React useDebounce Hook",
    lang: "typescript",
    tags: ["react", "hooks", "utility"],
    code: `import { useState, useEffect } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;`,
  },
  {
    id: 6,
    title: "LRU Cache (Python)",
    lang: "python",
    tags: ["dsa", "caching", "interview"],
    code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`,
  },
];
