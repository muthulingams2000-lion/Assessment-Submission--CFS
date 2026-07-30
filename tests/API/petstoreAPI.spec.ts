import { test, expect } from '@playwright/test';

test.describe('PetStore API CRUD Operations', () => {

  test('Create, Read, Update and Delete Pet', async ({ request }) => {

    const baseUrl = 'https://petstore.swagger.io/v2';

    // Dynamic test data
    const petId = Date.now();
    const petName = `AutomationPet_${petId}`;
    const updatedPetName = `UpdatedPet_${petId}`;


    // CREATE RESOURCE - POST
   

    const createResponse = await request.post(
      `${baseUrl}/pet`,
      {
        data: {
          id: petId,
          name: petName,
          status: 'available',
          category: {
            id: 1,
            name: 'Dogs'
          },
          photoUrls: [
            'https://example.com/pet.jpg'
          ],
          tags: [
            {
              id: 1,
              name: 'automation'
            }
          ]
        }
      }
    );


    expect(createResponse.status()).toBe(200);


    const createdPet = await createResponse.json();

    console.log('Created Pet:', createdPet);


    expect(createdPet.id).toBe(petId);
    expect(createdPet.name).toBe(petName);



    //  READ RESOURCE - GET
    

    let getResponse;
    let retrievedPet;


    // Retry because PetStore public API may take time to sync
    for (let attempt = 1; attempt <= 5; attempt++) {

      getResponse = await request.get(
        `${baseUrl}/pet/${petId}`
      );


      console.log(
        `GET Attempt ${attempt}:`,
        getResponse.status()
      );


      if (getResponse.status() === 200) {

        retrievedPet = await getResponse.json();
        break;

      }


      await new Promise(resolve =>
        setTimeout(resolve, 3000)
      );

    }


    expect(getResponse.status()).toBe(200);


    expect(retrievedPet.id).toBe(petId);
    expect(retrievedPet.name).toBe(petName);



    
    // UPDATE RESOURCE - PUT
  

    const updateResponse = await request.put(
      `${baseUrl}/pet`,
      {
        data: {
          id: petId,
          name: updatedPetName,
          status: 'available',
          category: {
            id: 1,
            name: 'Dogs'
          },
          photoUrls: [
            'https://example.com/pet.jpg'
          ],
          tags: [
            {
              id: 1,
              name: 'automation'
            }
          ]
        }
      }
    );


    expect(updateResponse.status()).toBe(200);


    const updatedPet = await updateResponse.json();


    console.log('Updated Pet:', updatedPet);


    expect(updatedPet.id).toBe(petId);
    expect(updatedPet.name).toBe(updatedPetName);



    // Verify update using GET

    const verifyUpdateResponse = await request.get(
      `${baseUrl}/pet/${petId}`
    );


    expect(verifyUpdateResponse.status()).toBe(200);


    const verifyUpdateBody =
      await verifyUpdateResponse.json();


    expect(verifyUpdateBody.name)
      .toBe(updatedPetName);



 
    // DELETE RESOURCE - DELETE
   

    const deleteResponse = await request.delete(
      `${baseUrl}/pet/${petId}`
    );


    expect(deleteResponse.status()).toBe(200);



    
    //  CONFIRM DELETE - GET
   

    const deletedPetResponse = await request.get(
      `${baseUrl}/pet/${petId}`
    );


    expect(deletedPetResponse.status())
      .toBe(404);


  });

});