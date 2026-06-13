
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
id: faker.lorem.sentence(1),
timestamp: faker.lorem.sentence(1),
sourceIp: faker.lorem.sentence(1),
destinationIp: faker.lorem.sentence(1),
signature: faker.lorem.sentence(1),
severity: faker.lorem.sentence(1),
rawMessage: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
