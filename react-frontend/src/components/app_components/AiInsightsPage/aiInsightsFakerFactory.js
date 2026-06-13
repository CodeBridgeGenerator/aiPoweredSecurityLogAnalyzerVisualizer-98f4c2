
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
id: faker.lorem.sentence("8"),
logId: faker.lorem.sentence(""),
attackType: faker.lorem.sentence(""),
confidenceScore: faker.lorem.sentence(""),
explanation: faker.lorem.sentence(""),
remediation: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
