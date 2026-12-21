function strToObject(str) {

    const keys = str.split('.');

    const result = {};
    let current = result;

    keys.forEach((key) => {
      current[key] = {};
      current = current[key];
    });

    return result;
}

const str = 'one.two.three.four.five';

console.dir(strToObject(str), { depth: null });
