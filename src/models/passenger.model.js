const camelize = require('camleize');
const connection = require('./connection');

const findAll = async () => {
    const [passenger] = await connection.execute(
        'SELECT * FROM passengers',
    );
    return camelize(passengers);
};

const findById = async (passengerId) => {
    const [[passenger]] = await connection.execute(
        'SELECT * FROM passengens WHERE id = ?',
        [passengerId]
    );
    return camelize(passenger);
};

module.exports = {
    findAll,
    findById,
};