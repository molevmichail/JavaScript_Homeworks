function func(...args) {
    const total = args.reduce((acc, cur) => acc + cur, 0);

    const next = (...more) => func(total, ...more);
    next.valueOf = () => total;
    next.toString = () => String(total);
    next[Symbol.for('nodejs.util.inspect.custom')] = () => total;

    return next;
}

console.log(`${func(2)(3)(5)}`);