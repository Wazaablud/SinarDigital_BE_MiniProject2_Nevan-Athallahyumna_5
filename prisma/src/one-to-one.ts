async function createUserWithProfile() {
    const user = await prisma.user.create({
        data: {},
    });

    const profile = await prisma.profile.create({
        data: {
            name: faker.person.firstName(),
            userId: user.id,
        },
    });

    const userOne = await prisma.user.findUnique({
        where: {
            id: user.id,
        },
        include: {
            profile: {
                select: {
                    id : true,
                    name: true,
                }
            },
        },
    });

    const userTwo = await prisma.user.findUnique({
        data: {
            profile: {
                create: {
                    name: faker.person.firstName(),
                },
            },
        },
        include: {
            profile: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });

    return { userOne, userTwo };
}

console.log("one-to-one");
console.log(await createUserWithProfile());