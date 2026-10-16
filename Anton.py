def game():
    # Initialize player stats
    coins = 0
    hp = 100
    stamina = 100

    # Game introduction
    print("Welcome traveler!")
    print("You look hungry, do you want some food?")
    #Anton does not have any coins
    input("yes or no: ")
    if coins == 0:
        print("Anton has no coins.")
    print("I'm sorry traveler, but you have no coins.")
    print("If you like, you can help me in the shop and earn some coins.")
    answer = input("Do you want to help in the shop? yes or no: ")
    if answer.lower() == "yes":
        print("You start helping in the shop and earn some coins.")
        coins += 10
    else:
        print("You decide not to help in the shop.")
        print("You leave the shop without eating, and you DIED.")
        exit()